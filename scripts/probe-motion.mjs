// Motion probe: measures what is really on screen in headless Chrome against the production build.
// Run through `npm run probe:motion` (builds first). Exit code 1 when a check fails.
//
// Desktop 1440x900: every page is scrolled with real wheel input, forward then back, while a
// requestAnimationFrame recorder measures each painted frame. Then settled samples, label clicks,
// and the static modes (390x844, prefers-reduced-motion, JavaScript disabled).
import { access } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { launchChrome, startPreview, waitFor } from './lib/cdp.mjs';

const root = new URL('../', import.meta.url);
const PORT = 4357;
const WIDTH = 1440;
const HEIGHT = 900;
const DOT_TOLERANCE = 3; // px between the dot centre and the circle line
const DRIFT_TOLERANCE = 0.5; // px a pinned stage may move
const BLANK_LIMIT = 350; // ms a chapter swap may take with no chapter above 50 %
const pages = ['/patients/', '/medecins/', '/securite/', '/partenaires/'];
const motionReady = "document.documentElement.hasAttribute('data-motion')";

// Runs inside the page. Records one measurement per painted frame.
const recorder = `(() => {
  const q = (selector, scope = document) => scope.querySelector(selector);
  const qa = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  // Opacity as painted: own opacity times every ancestor's, 0 when hidden.
  const shown = (element) => {
    if (!element) return 0;
    if (getComputedStyle(element).visibility !== 'visible') return 0;
    let value = 1;
    for (let node = element; node && node !== document.body; node = node.parentElement) value *= Number(getComputedStyle(node).opacity);
    return value;
  };
  const round = (value) => Math.round(value * 100) / 100;
  const measure = () => {
    const vh = innerHeight;
    const frame = { t: round(performance.now()), y: round(scrollY) };
    const header = q('[data-site-header]');
    if (header) frame.header = { full: round(shown(q('.header-inner', header))), capsule: round(shown(q('[data-header-capsule]', header))) };
    const hero = q('[data-scene="hero"]');
    if (hero) {
      const box = hero.getBoundingClientRect();
      const content = ['h1', '.oc-lead', '[data-hero-door]', '[data-choice-prompt]', '[data-choice-tile]'].flatMap((selector) => qa(selector, hero));
      frame.hero = {
        pinned: box.top <= 0 && box.bottom >= vh, onScreen: box.bottom > 0,
        top: round(q('[data-hero-stage]', hero).getBoundingClientRect().top),
        content: round(Math.max(...content.map(shown))),
        tiles: qa('[data-choice-tile]', hero).map((tile) => round(shown(tile))),
      };
    }
    const circle = q('[data-scene="circle"]');
    if (circle) {
      const box = circle.getBoundingClientRect();
      const orbit = q('.orbit', circle).getBoundingClientRect();
      const dot = q('.orbit-dot', circle).getBoundingClientRect();
      const cx = orbit.left + orbit.width / 2;
      const cy = orbit.top + orbit.height / 2;
      const dx = dot.left + dot.width / 2 - cx;
      const dy = dot.top + dot.height / 2 - cy;
      frame.circle = {
        pinned: box.top <= 0 && box.bottom >= vh,
        top: round(q('[data-circle-stage]', circle).getBoundingClientRect().top),
        // The line has radius 250 in a 520 box.
        dotError: round(Math.abs(Math.hypot(dx, dy) - orbit.width * 250 / 520)),
        angle: round((Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360),
        copies: qa('[data-circle-copy]', circle).map((copy) => round(shown(copy))),
        phones: qa('[data-circle-phone]', circle).map((phone) => round(shown(phone))),
        // "chapter-step" of each phone screen, and of the step marked as current in each chapter.
        phoneKeys: qa('[data-circle-phone]', circle).map((phone) => phone.dataset.circlePhone),
        currentSteps: qa('[data-circle-copy]', circle).map((copy) => copy.dataset.circleCopy + '-' + qa('[data-circle-step]', copy).findIndex((step) => step.hasAttribute('data-current'))),
        current: qa('[data-circle-jump][aria-current]', circle).length,
      };
    }
    frame.doctors = qa('[data-scene="doctor"]').map((scene) => {
      const rail = q('.device-rail', scene);
      const box = scene.getBoundingClientRect();
      const railBox = rail.getBoundingClientRect();
      const stick = Number.parseFloat(getComputedStyle(rail).top) || 0;
      const rows = qa('[data-scroll-row]', scene);
      const current = rows.findIndex((row) => row.hasAttribute('aria-current'));
      const centred = rows.findIndex((row) => { const r = row.getBoundingClientRect(); return r.top <= vh / 2 && r.bottom > vh / 2; });
      const fill = q('.progress-line-fill', scene)?.getBoundingClientRect();
      const line = q('.progress-line', scene)?.getBoundingClientRect();
      return {
        pinned: box.top < stick - 1 && box.bottom > stick + railBox.height + 1,
        railOffset: round(railBox.top - stick),
        currentCount: rows.filter((row) => row.hasAttribute('aria-current')).length,
        current, centred,
        fillGap: fill && line && line.top < vh / 2 && line.bottom > vh / 2 ? round(fill.bottom - vh / 2) : null,
        // One list of screen opacities per device (web, mobile app).
        devices: qa('[data-device]', scene).map((device) => qa('[data-device-screen]', device).map((screen) => round(shown(screen)))),
      };
    });
    return frame;
  };
  let frames = [];
  let running = false;
  const tick = () => { if (!running) return; frames.push(measure()); requestAnimationFrame(tick); };
  window.__probe = {
    measure,
    start() { frames = []; running = true; requestAnimationFrame(tick); },
    stop() { running = false; return frames; },
  };
  return true;
})()`;

// Static modes: no pins, nothing hidden, no sideways scroll.
const staticAudit = `(() => {
  const qa = (selector) => [...document.querySelectorAll(selector)];
  const painted = (element) => {
    if (getComputedStyle(element).visibility !== 'visible') return false;
    const box = element.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) return false;
    for (let node = element; node && node !== document.body; node = node.parentElement) {
      const style = getComputedStyle(node);
      if (style.display === 'none' || Number(style.opacity) < 0.99) return false;
    }
    return true;
  };
  const content = ['[data-scene="hero"] h1', '[data-scene="hero"] .oc-lead', '[data-hero-door]', '[data-hero-facts]', '[data-choice-tile]',
    '[data-handoff-intro]', '[data-circle-copy]', '[data-circle-step]', '[data-circle-phone]', '[data-privacy-word]', '[data-reveal]',
    '[data-scroll-row]'];
  const hidden = [];
  let total = 0;
  let unseen = 0;
  for (const selector of content) for (const element of qa(selector)) { total++; if (!painted(element)) { unseen++; hidden.push(selector); } }
  const pins = qa('[data-hero-stage], [data-circle-stage], .device-rail').filter((element) => ['sticky', 'fixed'].includes(getComputedStyle(element).position)).length;
  return {
    motion: document.documentElement.hasAttribute('data-motion'), pins, total, unseen, hidden: [...new Set(hidden)],
    inert: qa('[data-scene] [inert], [data-scene][inert]').length,
    overflow: document.documentElement.scrollWidth - innerWidth,
    // A phone browser widens its layout when something sticks out: then overflow reads 0 but the page pans sideways.
    layout: innerWidth,
  };
})()`;

const failures = [];
const lines = [];
const fail = (page, message) => failures.push(`${page} ${message}`);
const max = (values) => values.reduce((a, b) => Math.max(a, b), 0);
const min = (values) => values.reduce((a, b) => Math.min(a, b), Infinity);

async function wheelRun(chrome, from, to) {
  await chrome.scrollTo(from, 1600);
  await chrome.evaluate('__probe.start()');
  const direction = Math.sign(to - from);
  for (let y = from; direction > 0 ? y < to : y > to; y += direction * 24) {
    await chrome.wheel(direction * 24, { x: WIDTH / 2, y: HEIGHT / 2 });
    await delay(10);
  }
  const wheelEnd = await chrome.evaluate('performance.now()');
  await delay(1700);
  return { frames: await chrome.evaluate('__probe.stop()'), wheelEnd, direction };
}

// Checks that hold on every painted frame of a wheel run.
function checkFrames(page, label, { frames, wheelEnd, direction }) {
  const stats = { frames: frames.length, dot: 0, drift: 0, blank: 0, heroContent: 1, headerSum: 2, against: 0 };
  let blankSince = null;
  let previous = null;
  for (const frame of frames) {
    const at = `at scrollY ${frame.y} (${label})`;
    // The scroll must never be pulled against the visitor while they are scrolling.
    if (previous && frame.t <= wheelEnd) stats.against = Math.max(stats.against, direction * (previous.y - frame.y));
    previous = frame;
    if (frame.hero?.pinned) {
      stats.drift = Math.max(stats.drift, Math.abs(frame.hero.top));
      stats.heroContent = Math.min(stats.heroContent, frame.hero.content);
    }
    if (frame.header) stats.headerSum = Math.min(stats.headerSum, frame.header.full + frame.header.capsule);
    const circle = frame.circle;
    if (circle?.pinned) {
      stats.dot = Math.max(stats.dot, circle.dotError);
      stats.drift = Math.max(stats.drift, Math.abs(circle.top));
      const visible = circle.copies.filter((value) => value > 0.5).length;
      if (visible > 1) fail(page, `two chapters visible ${at}: ${circle.copies}`);
      if (visible === 0) blankSince ??= frame.t; else blankSince = null;
      if (blankSince !== null) stats.blank = Math.max(stats.blank, frame.t - blankSince);
      if (max(circle.phones) < 0.5) fail(page, `phone screen empty ${at}: ${circle.phones}`);
      if (circle.current !== 1) fail(page, `${circle.current} active labels ${at}`);
    }
    for (const doctor of frame.doctors) {
      if (doctor.pinned) stats.drift = Math.max(stats.drift, Math.abs(doctor.railOffset));
      if (doctor.currentCount !== 1) fail(page, `${doctor.currentCount} active rows ${at}`);
      for (const screens of doctor.devices) if (max(screens) < 0.5) fail(page, `device screen empty ${at}: ${screens}`);
    }
  }
  if (stats.dot > DOT_TOLERANCE) fail(page, `dot left the line by ${stats.dot}px (${label})`);
  if (stats.drift > DRIFT_TOLERANCE) fail(page, `pinned stage drifted ${stats.drift}px (${label})`);
  if (stats.blank > BLANK_LIMIT) fail(page, `no chapter visible for ${Math.round(stats.blank)}ms (${label})`);
  if (stats.heroContent < 0.5) fail(page, `hero card nearly empty, strongest content at ${stats.heroContent} (${label})`);
  if (stats.headerSum < 0.6) fail(page, `header blinked out, layers sum ${stats.headerSum} (${label})`);
  if (stats.against > 2) fail(page, `scroll pulled ${stats.against}px against the wheel (${label})`);
  lines.push(`${page.padEnd(11)} ${label.padEnd(8)} frames ${String(stats.frames).padStart(4)}  dot ${stats.dot.toFixed(2)}px  drift ${stats.drift.toFixed(2)}px  swap gap ${String(Math.round(stats.blank)).padStart(3)}ms  hero min ${stats.heroContent.toFixed(2)}  header min ${stats.headerSum.toFixed(2)}  against ${stats.against.toFixed(0)}px`);
}

// Checks at rest: scroll to a position, let scrub, snap and swaps finish, then measure.
async function checkSettled(chrome, page) {
  const span = await chrome.evaluate(`(() => {
    const circle = document.querySelector('[data-scene="circle"]');
    const doctors = [...document.querySelectorAll('[data-scene="doctor"]')].map((scene) => {
      const track = scene.querySelector('[data-scroll-track]').getBoundingClientRect();
      return { top: scrollY + track.top, bottom: scrollY + track.bottom };
    });
    const box = circle?.getBoundingClientRect();
    return { circle: box ? { top: scrollY + box.top, bottom: scrollY + box.bottom } : null, doctors, vh: innerHeight };
  })()`);
  let worstDot = 0;
  let samples = 0;
  if (span.circle) {
    const seenScreens = new Set();
    const from = span.circle.top;
    const to = span.circle.bottom - span.vh;
    for (let i = 0; i <= 12; i++) {
      await chrome.scrollTo(from + (to - from) * i / 12, 1500);
      const frame = await chrome.evaluate('__probe.measure()');
      const circle = frame.circle;
      samples++;
      worstDot = Math.max(worstDot, circle.dotError);
      const on = circle.copies.filter((value) => value >= 0.99).length;
      const off = circle.copies.filter((value) => value <= 0.01).length;
      if (on !== 1 || off !== circle.copies.length - 1) fail(page, `at rest, chapters ${circle.copies} at scrollY ${frame.y}`);
      if (circle.phones.filter((value) => value >= 0.99).length !== 1) fail(page, `at rest, phone screens ${circle.phones} at scrollY ${frame.y}`);
      // The phone shows the screen of the step marked as current in the visible chapter.
      const chapter = circle.copies.findIndex((value) => value >= 0.99);
      const screen = circle.phoneKeys[circle.phones.findIndex((value) => value >= 0.99)];
      if (screen !== circle.currentSteps[chapter]) fail(page, `phone shows screen ${screen} but the current step is ${circle.currentSteps[chapter]} at scrollY ${frame.y}`);
      seenScreens.add(screen);
      if (circle.dotError > DOT_TOLERANCE) fail(page, `at rest, dot ${circle.dotError}px off the line at scrollY ${frame.y}`);
      if (Math.abs(circle.top) > DRIFT_TOLERANCE && circle.pinned) fail(page, `at rest, circle stage at ${circle.top}px at scrollY ${frame.y}`);
    }
    if (seenScreens.size < 5) fail(page, `only ${seenScreens.size} different phone screens seen at rest`);
    // Labels are buttons: each one brings its own chapter.
    for (const index of [2, 0, 1]) {
      await chrome.evaluate(`document.querySelector('[data-circle-jump="${index}"]').click()`);
      await delay(2200);
      const frame = await chrome.evaluate('__probe.measure()');
      samples++;
      if (frame.circle.copies.findIndex((value) => value >= 0.99) !== index) fail(page, `label ${index} click showed chapters ${frame.circle.copies}`);
      const shownScreen = frame.circle.phoneKeys[frame.circle.phones.findIndex((value) => value >= 0.99)];
      if (shownScreen !== `${index}-0`) fail(page, `label ${index} click showed phone screen ${shownScreen}, expected the first step`);
    }
  }
  let worstFill = 0;
  for (const [index, doctor] of span.doctors.entries()) {
    for (let i = 0; i <= 10; i++) {
      const centre = doctor.top + (doctor.bottom - doctor.top) * (0.04 + 0.92 * i / 10);
      await chrome.scrollTo(centre - span.vh / 2, 1400);
      const frame = await chrome.evaluate('__probe.measure()');
      const scene = frame.doctors[index];
      samples++;
      if (scene.centred >= 0 && scene.current !== scene.centred) fail(page, `row ${scene.centred} is at the screen centre but row ${scene.current} is active at scrollY ${frame.y}`);
      if (scene.devices.length !== 2) fail(page, `${scene.devices.length} devices in the doctor scene (web and mobile app expected)`);
      for (const screens of scene.devices) {
        if (screens.filter((value) => value >= 0.99).length !== 1) fail(page, `device screens ${screens} at scrollY ${frame.y}`);
        else if (screens.findIndex((value) => value >= 0.99) !== scene.current) fail(page, `device shows screen ${screens.findIndex((value) => value >= 0.99)} but row ${scene.current} is active at scrollY ${frame.y}`);
      }
      if (scene.fillGap !== null) worstFill = Math.max(worstFill, Math.abs(scene.fillGap));
      if (scene.pinned && Math.abs(scene.railOffset) > DRIFT_TOLERANCE) fail(page, `device drifted ${scene.railOffset}px at scrollY ${frame.y}`);
    }
  }
  if (worstFill > 3) fail(page, `progress line ends ${worstFill}px from the screen centre`);
  if (samples) lines.push(`${page.padEnd(11)} at rest  samples ${String(samples).padStart(2)}  dot ${worstDot.toFixed(2)}px  progress line ${worstFill.toFixed(2)}px from centre`);
}

async function checkHeader(chrome, page) {
  await chrome.scrollTo(0, 900);
  const top = (await chrome.evaluate('__probe.measure()')).header;
  const maxY = await chrome.evaluate('document.documentElement.scrollHeight - innerHeight');
  await chrome.scrollTo(Math.min(maxY, 2600), 900);
  const down = (await chrome.evaluate('__probe.measure()')).header;
  await chrome.scrollTo(0, 900);
  const back = (await chrome.evaluate('__probe.measure()')).header;
  if (top.full < 0.99 || top.capsule > 0.01) fail(page, `header at the top: full ${top.full}, capsule ${top.capsule}`);
  if (down.full > 0.01 || down.capsule < 0.99) fail(page, `header after the hero: full ${down.full}, capsule ${down.capsule}`);
  if (back.full < 0.99 || back.capsule > 0.01) fail(page, `header back at the top: full ${back.full}, capsule ${back.capsule}`);
}

// The home page's situations rail: more cards than fit, the next one peeking, arrows moving one card.
const railState = `(() => {
  const rail = document.querySelector('[data-rail]');
  if (!rail) return null;
  const slides = [...rail.children].map((slide) => slide.getBoundingClientRect());
  return {
    slides: slides.length, left: Math.abs(rail.scrollLeft), end: rail.scrollWidth - rail.clientWidth,
    pitch: slides.length > 1 ? slides[1].left - slides[0].left : 0,
    peeking: slides.filter((box) => box.left < innerWidth && box.right > innerWidth).length,
    arrows: [...document.querySelectorAll('[data-rail-step]')].map((button) => button.disabled),
    arrowsShown: [...document.querySelectorAll('[data-rail-step]')].filter((button) => button.getBoundingClientRect().width > 0).length,
    open: document.querySelectorAll('dialog[open]').length,
  };
})()`;

async function checkRail(chrome, page, label, { arrows }) {
  const start = await chrome.evaluate(railState);
  if (!start) return;
  if (start.slides < 4) fail(page, `${label}: rail has ${start.slides} cards`);
  if (start.end < start.pitch) fail(page, `${label}: rail has nothing to scroll (${start.end}px)`);
  if (start.peeking !== 1) fail(page, `${label}: ${start.peeking} card(s) peeking at the edge, expected 1`);
  let moved = 'not tested';
  if (arrows) {
    if (start.arrowsShown !== 2 || start.arrows[0] !== true || start.arrows[1] !== false) fail(page, `${label}: rail arrows at the start ${start.arrowsShown} shown, disabled ${start.arrows}`);
    await chrome.evaluate(`document.querySelector('[data-rail]').scrollIntoView({ block: 'center' })`);
    await chrome.evaluate(`document.querySelector('[data-rail-step="1"]').click()`);
    await delay(1100);
    const next = await chrome.evaluate(railState);
    moved = `${Math.round(next.left - start.left)}px for a ${Math.round(start.pitch)}px card`;
    if (Math.abs(next.left - start.left - start.pitch) > 2) fail(page, `${label}: next arrow moved ${moved}`);
    if (next.arrows[0] !== false) fail(page, `${label}: previous arrow still disabled after moving`);
    await chrome.evaluate(`document.querySelector('[data-rail] .target').click()`);
    await delay(400);
    const open = await chrome.evaluate(railState);
    if (open.open !== 1) fail(page, `${label}: card click opened ${open.open} panel(s)`);
    await chrome.evaluate(`document.querySelector('dialog[open] [data-panel-close]')?.click()`);
  }
  lines.push(`${page.padEnd(11)} ${label.padEnd(14)} rail: ${start.slides} cards, ${start.peeking} peeking, next arrow ${moved}`);
}

// Loading. Layout must stay cheap (a size container per card once cost 5 s on the home page),
// one stylesheet may block the first paint, and a reload from the middle of the page must
// show the motion layout at once: no plain layout first, nothing moving afterwards.
const LAYOUT_BUDGET_MS = 500;
const metricsOf = async (chrome) => Object.fromEntries((await chrome.send('Performance.getMetrics')).metrics.map(({ name, value }) => [name, value]));
async function checkLoad(chrome, page, url) {
  await chrome.send('Performance.enable');
  await chrome.viewport(WIDTH, HEIGHT);
  await chrome.open('about:blank');
  const before = await metricsOf(chrome);
  await chrome.open(url, motionReady);
  const after = await metricsOf(chrome);
  const layout = Math.round((after.LayoutDuration - before.LayoutDuration) * 1000);
  const load = await chrome.evaluate(`(() => { const entries = performance.getEntriesByType('resource'); return {
    requests: entries.length + 1, blocking: entries.filter((entry) => entry.renderBlockingStatus === 'blocking').map((entry) => entry.name.split('/').pop()),
    stylesheets: document.querySelectorAll('link[rel="stylesheet"]').length }; })()`);
  if (layout > LAYOUT_BUDGET_MS) fail(page, `layout took ${layout}ms while loading (budget ${LAYOUT_BUDGET_MS}ms)`);
  if (load.stylesheets !== 1) fail(page, `${load.stylesheets} stylesheets, expected 1`);
  if (load.blocking.length > 2) fail(page, `${load.blocking.length} render-blocking files: ${load.blocking.join(', ')}`);

  const maxY = await chrome.evaluate('document.documentElement.scrollHeight - innerHeight');
  await chrome.scrollTo(Math.round(maxY * 0.4), 700);
  await chrome.send('Page.reload');
  let state = null;
  for (let i = 0; i < 40; i++) {
    await delay(100);
    state = await chrome.evaluate(`document.readyState === 'complete' && { pending: document.documentElement.hasAttribute('data-motion-pending'), motion: ${motionReady}, y: Math.round(scrollY) }`).catch(() => null);
    if (state && !state.pending && state.motion) break;
  }
  await delay(900);
  const shift = await chrome.evaluate(`new Promise((resolve) => { let total = 0; new PerformanceObserver((list) => { for (const entry of list.getEntries()) if (!entry.hadRecentInput) total += entry.value; }).observe({ type: 'layout-shift', buffered: true }); setTimeout(() => resolve(Math.round(total * 1000) / 1000), 100); })`);
  if (!state || state.pending || !state.motion) fail(page, `reload mid-page: page not shown or motion not ready (${JSON.stringify(state)})`);
  if (shift > 0.02) fail(page, `reload mid-page: content moved after the first paint (layout shift ${shift})`);
  lines.push(`${page.padEnd(11)} loading  layout ${String(layout).padStart(3)}ms  requests ${load.requests}  render-blocking ${load.blocking.length}  reload mid-page: layout shift ${shift}`);
}

async function checkStatic(chrome, page, url, label, ready, expectedWidth = WIDTH) {
  await chrome.open(url, ready);
  const audit = await chrome.evaluate(staticAudit);
  if (audit.layout !== expectedWidth) fail(page, `${label}: layout is ${audit.layout}px wide on a ${expectedWidth}px screen`);
  if (audit.motion) fail(page, `${label}: motion is on`);
  if (audit.pins) fail(page, `${label}: ${audit.pins} pinned stage(s)`);
  if (audit.hidden.length) fail(page, `${label}: hidden content ${audit.hidden.join(', ')}`);
  if (audit.inert) fail(page, `${label}: ${audit.inert} inert element(s)`);
  if (audit.overflow > 0) fail(page, `${label}: page is ${audit.overflow}px wider than the screen`);
  lines.push(`${page.padEnd(11)} ${label.padEnd(14)} pins ${audit.pins}  content visible ${audit.total - audit.unseen}/${audit.total}  sideways overflow ${Math.max(0, audit.overflow)}px`);
}

await access(new URL('dist/index.html', root)).catch(() => { throw new Error('No build found: run `npm run build` first (npm run probe:motion does it).'); });
// Astro allows one preview per project: reuse a running one, it serves the same dist folder.
const base = `http://127.0.0.1:${PORT}`;
const running = await fetch(base).then((response) => response.ok, () => false);
const preview = running ? null : startPreview(root, PORT);
const chrome = await launchChrome();
try {
  await waitFor(base);
  for (const page of pages) {
    await chrome.viewport(WIDTH, HEIGHT);
    await chrome.open(base + page, motionReady);
    await chrome.evaluate(recorder);
    const maxY = await chrome.evaluate('document.documentElement.scrollHeight - innerHeight');
    checkFrames(page, 'forward', await wheelRun(chrome, 0, maxY));
    checkFrames(page, 'reverse', await wheelRun(chrome, maxY, 0));
    await checkSettled(chrome, page);
    await checkHeader(chrome, page);
    await checkRail(chrome, page, 'desktop', { arrows: true });
    await checkLoad(chrome, page, base + page);
  }
  for (const page of pages) {
    await chrome.viewport(390, 844, { mobile: true });
    await checkStatic(chrome, page, base + page, '390x844', 'true', 390);
    await checkRail(chrome, page, '390x844', { arrows: false });
    await chrome.viewport(WIDTH, HEIGHT, { reducedMotion: true });
    await checkStatic(chrome, page, base + page, 'reduced motion', 'true');
  }
  // Resizing below the desktop breakpoint mid-scene must leave a clean static page, and motion must come back.
  for (const [page, y] of [['/patients/', 3000], ['/medecins/', 2400]]) {
    await chrome.viewport(WIDTH, HEIGHT);
    await chrome.open(base + page, motionReady);
    await chrome.scrollTo(y, 1200);
    await chrome.viewport(900, HEIGHT);
    await delay(700);
    const audit = await chrome.evaluate(staticAudit);
    if (audit.motion || audit.pins || audit.hidden.length || audit.inert) fail(page, `after resize to 900px: motion ${audit.motion}, pins ${audit.pins}, inert ${audit.inert}, hidden ${audit.hidden.join(', ')}`);
    await chrome.viewport(WIDTH, HEIGHT);
    await delay(700);
    const back = await chrome.evaluate(motionReady);
    if (!back) fail(page, 'motion did not come back after resizing to 1440px');
    lines.push(`${page.padEnd(11)} resize 1440 > 900 > 1440  static: pins ${audit.pins}, inert ${audit.inert}, content visible ${audit.total - audit.unseen}/${audit.total}  motion back: ${back}`);
  }
  await chrome.viewport(WIDTH, HEIGHT);
  await chrome.send('Emulation.setScriptExecutionDisabled', { value: true });
  for (const page of pages) await checkStatic(chrome, page, base + page, 'no JavaScript', 'true');
  await chrome.send('Emulation.setScriptExecutionDisabled', { value: false });

  lines.forEach((line) => console.log(line));
  console.log(`Probe: ${failures.length ? 'FAIL' : 'PASS'} (${failures.length} failure${failures.length === 1 ? '' : 's'})`);
  [...new Set(failures)].slice(0, 40).forEach((failure) => console.error(`  ${failure}`));
  if (failures.length) process.exitCode = 1;
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await chrome.close();
  preview?.stop();
}
