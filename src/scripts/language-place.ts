// Changing language keeps the visitor's place. Usually the words change inside the page
// (./language-swap.ts) and this file only keeps the reading line where it was, because texts
// of another length move what follows. When that is not possible, the link is followed:
// the page in the other language is a separate
// document with the same structure, so a click on a language link notes which block sits on the
// reading line (and which questions and tabs are open), and the new page opens on that block
// before it is shown (public/page-hold.js keeps it hidden until then).
import { prefetch } from 'astro:prefetch';
import { pageText, prepareSwap } from './language-swap';
import { locales } from '../i18n';

interface Place {
  to: string;
  at: number;
  // The block on the reading line (or the nearest one): its position in the list of blocks,
  // how far into it the line is (0 to 1), and how many pixels past its edge when outside it.
  index: number;
  count: number;
  tag: string;
  part: number;
  gap: number;
  // Fallback when the two pages differ: the share of the page already scrolled.
  share: number;
  // Open questions and selected tabs, by position.
  controls: number;
  on: number[];
}

const KEY = 'oc-place';
const root = document.documentElement;
// The line the visitor is most likely reading, as a share of the window height.
const LINE = 0.35;
const BLOCKS = 'section, article, h1, h2, h3, h4, p, li, figure, form, blockquote, dt, dd';
const CONTROLS = 'main :is(button[aria-expanded], [role="tab"])';

const blocks = () => [...document.querySelectorAll<HTMLElement>(`:is(main, [data-site-footer]) :is(${BLOCKS})`)];
const controls = () => [...document.querySelectorAll<HTMLElement>(CONTROLS)];
const isOn = (control: Element) =>
  control.getAttribute('aria-expanded') === 'true' || control.getAttribute('aria-selected') === 'true';
const samePage = (a: string, b: string) => {
  const bare = (path: string) => path.replace(new RegExp(`^/(${locales.join('|')})(?=/)`), '');
  return bare(a) === bare(b);
};
const range = () => Math.max(root.scrollHeight - window.innerHeight, 0);

// A pinned block (a scroll scene's stage, a stacked card) does not move with the page: its
// position says nothing about the scroll. The tall block around it does.
function pinned(element: Element): boolean {
  for (let node: Element | null = element; node && node !== document.body; node = node.parentElement) {
    const { position } = getComputedStyle(node);
    if (position === 'sticky' || position === 'fixed') return true;
  }
  return false;
}

// Where a block starts in the page. Layout positions, not what is drawn: a block that is still
// sliding into view (scroll reveal) counts where it will rest.
function pageTop(element: HTMLElement): number {
  let top = element.offsetTop;
  for (let parent = element.offsetParent as HTMLElement | null; parent; parent = parent.offsetParent as HTMLElement | null) {
    top += parent.offsetTop + parent.clientTop;
  }
  return top;
}
const readingLine = () => window.scrollY + window.innerHeight * LINE;

function capture(to: string): Place {
  const line = readingLine();
  const list = blocks();
  // Blocks on the line, innermost last, then the others by distance to the line.
  const ranked = list.flatMap((element, index) => {
    const height = element.offsetHeight;
    if (height <= 0) return [];
    const top = pageTop(element);
    const distance = Math.max(top - line, line - (top + height), 0);
    return [{ element, index, top, height, distance }];
  }).sort((a, b) => a.distance - b.distance || b.index - a.index);
  const found = ranked.find(({ element }) => !pinned(element));
  const buttons = controls();
  return {
    to, at: Date.now(),
    index: found?.index ?? -1, count: list.length, tag: found?.element.localName ?? '',
    part: found ? Math.min(Math.max((line - found.top) / found.height, 0), 1) : 0,
    gap: found ? line - Math.min(Math.max(line, found.top), found.top + found.height) : 0,
    share: range() ? window.scrollY / range() : 0,
    controls: buttons.length,
    on: buttons.flatMap((button, position) => (isOn(button) ? [position] : [])),
  };
}

function scrollToPlace(place: Place) {
  const list = blocks();
  let target = list.length === place.count ? list[place.index] : undefined;
  if (target?.localName !== place.tag) target = undefined;
  let { part, gap } = place;
  // A block that is closed on this page: the nearest visible block around it.
  while (target && target.offsetHeight <= 0) {
    target = target.parentElement?.closest<HTMLElement>(BLOCKS) ?? undefined;
    part = 0;
    gap = 0;
  }
  const top = target
    ? pageTop(target) + part * target.offsetHeight + gap - window.innerHeight * LINE
    : place.share * range();
  window.scrollTo({ top: Math.min(Math.max(top, 0), range()), behavior: 'instant' });
  // The header and the mobile button follow the scroll: tell them now, not one frame later.
  window.dispatchEvent(new Event('scroll'));
}

function read(): Place | undefined {
  try {
    const place = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Place | null;
    sessionStorage.removeItem(KEY);
    return place && place.to === location.pathname && Date.now() - place.at < 15000 ? place : undefined;
  } catch {
    return undefined;
  }
}

let pending = read();
let placed: Place | undefined;
let moved = false;

/** Opens the page at the place noted before the language change. True when it just did. */
export function restorePlace(): boolean {
  const place = pending;
  if (!place) return false;
  pending = undefined;
  placed = place;
  const buttons = controls();
  if (buttons.length === place.controls) {
    buttons.forEach((button, position) => {
      const wanted = place.on.includes(position);
      // Tabs close when another opens; only a question is closed by a click on itself.
      if (wanted !== isOn(button) && (wanted || button.hasAttribute('aria-expanded'))) button.click();
    });
  }
  scrollToPlace(place);
  root.removeAttribute('data-place-pending');
  // Fonts and images can still change heights: put the block back, unless the visitor moved on.
  for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
    window.addEventListener(type, () => { moved = true; }, { once: true, passive: true });
  }
  void document.fonts.ready.then(adjustPlace);
  if (document.readyState !== 'complete') window.addEventListener('load', adjustPlace, { once: true });
  return true;
}

/** Puts the block back on the reading line after a change of layout. */
export function adjustPlace() {
  if (placed && !moved) scrollToPlace(placed);
}

// Pages with scroll motion restore the place themselves, once their layout is ready
// (src/scripts/motion/index.ts). Every other page does it here, after all page scripts ran:
// page scripts are modules, and DOMContentLoaded comes after the last of them.
if (pending) {
  if (document.readyState === 'complete') restorePlace();
  else {
    document.addEventListener('DOMContentLoaded', restorePlace, { once: true });
    window.addEventListener('load', restorePlace, { once: true });
  }
}

// Fetches a page in another language and its scripts in advance. Resolves when they are in.
const warming = new Map<string, Promise<void>>();
function warm(href: string): Promise<void> {
  let ready = warming.get(href);
  if (!ready) {
    prefetch(href);
    ready = Promise.all([pageText(href), pageText(location.pathname)]).then(([html]) => Promise.all(
      [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map(([, source]) => new Promise<void>((done) => {
        const preload = document.createElement('link');
        preload.rel = 'modulepreload';
        preload.href = source!;
        preload.onload = preload.onerror = () => done();
        document.head.append(preload);
      })),
    )).then(() => undefined, () => undefined);
    warming.set(href, ready);
  }
  return ready;
}

// When a language menu opens, warm its pages, so the change is instant. Skipped when the visitor
// asked to save data.
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-language-menu]')) {
  menu.addEventListener('toggle', () => {
    if (!menu.open || saveData) return;
    for (const link of menu.querySelectorAll<HTMLAnchorElement>('a[hreflang]:not([aria-current])')) void warm(link.href);
  });
}

// A click on a language link: the words change inside the page, with a short cross-fade. If
// this page cannot be changed in place, the current page stays on screen until the other one
// is ready (2.5 seconds at most), then the browser swaps them at the same place.
const WAIT = 2500;
let leaving = false;
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[hreflang]') : null;
  if (!link || link.target || link.origin !== location.origin || !samePage(link.pathname, location.pathname)) return;
  event.preventDefault();
  // The language already on screen: only close the menu.
  if (link.hasAttribute('aria-current')) {
    link.closest('details')?.removeAttribute('open');
    return;
  }
  if (leaving) return;
  leaving = true;
  link.setAttribute('aria-busy', 'true');
  const go = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(capture(link.pathname)));
    } catch { /* Storage is blocked: the page opens at the top. */ }
    location.assign(link.href);
  };
  const settle = () => {
    leaving = false;
    link.removeAttribute('aria-busy');
    for (const menu of document.querySelectorAll('[data-language-menu][open]')) menu.removeAttribute('open');
  };
  const late = new Promise<undefined>((done) => { setTimeout(done, WAIT); });
  void Promise.race([prepareSwap(link.href).catch(() => undefined), late]).then((apply) => {
    if (!apply) {
      void Promise.race([warm(link.href), late]).then(go);
      return;
    }
    const change = () => {
      const place = capture(link.pathname);
      apply();
      // Scripts that write their own texts show them again in the new language.
      document.dispatchEvent(new Event('oc:language'));
      scrollToPlace(place);
      // Scroll scenes measure the new heights.
      document.dispatchEvent(new Event('oc:language-placed'));
      scrollToPlace(place);
      settle();
    };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) document.startViewTransition(change);
    else change();
  });
});
// Back to this page from the browser's memory: language links work again.
window.addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  leaving = false;
  for (const link of document.querySelectorAll('a[hreflang][aria-busy]')) link.removeAttribute('aria-busy');
});
