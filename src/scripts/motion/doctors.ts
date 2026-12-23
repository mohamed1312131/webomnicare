import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { all, EASE, markers, SCRUB, SWAP, token } from './shared';

type State = 'inactive' | 'active' | 'done';

// F: the device column is pinned by CSS position: sticky. The row crossing the screen
// centre is active, earlier rows are done, the line fills with the scroll, and each device
// (web and mobile app) shows the screen of the active row.
export function createDoctorScene(scene: HTMLElement): () => void {
  const track = scene.querySelector<HTMLElement>('[data-scroll-track]');
  const rows = track ? all(track, '[data-scroll-row]') : [];
  const devices = all(scene, '[data-device]').map((device) => all(device, '[data-device-screen]'));
  if (!track || !rows.length) return () => {};
  const dim = token('--oc-opacity-disabled', 0.4);
  const done = token('--oc-step-done-opacity', 0.7);
  const opacity: Record<State, number> = { inactive: dim, done, active: 1 };

  const line = document.createElement('span');
  line.className = 'progress-line';
  line.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span');
  fill.className = 'progress-line-fill';
  line.append(fill);
  track.prepend(line);
  gsap.set(fill, { scaleY: 0, transformOrigin: 'center top' });
  gsap.set(devices.flatMap((screens) => screens.slice(1)), { autoAlpha: 0 });

  const anchor = (row: HTMLElement) => row.querySelector<HTMLElement>('[data-row-anchor]') ?? row;
  // Centre of a row's marker, measured from the top of the track (layout only, no transforms).
  const centre = (row: HTMLElement) => {
    const target = anchor(row);
    let top = target.offsetHeight / 2;
    for (let node: HTMLElement | null = target; node && node !== track; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
    return top;
  };
  const measure = () => {
    const first = centre(rows[0]);
    line.style.top = `${first}px`;
    line.style.height = `${Math.max(0, centre(rows[rows.length - 1]) - first)}px`;
  };

  // The language changed: the status words follow.
  document.addEventListener('oc:language', () => {
    for (const row of rows) {
      const status = row.querySelector<HTMLElement>('[data-step-status]');
      if (status) status.textContent = status.dataset[row.dataset.state ?? 'inactive'] ?? '';
    }
  });

  let active = -1;
  const select = (index: number, instant = false) => {
    if (index === active) return;
    const previous = active;
    active = index;
    rows.forEach((row, position) => {
      const state: State = position === index ? 'active' : position < index ? 'done' : 'inactive';
      row.dataset.state = state;
      if (state === 'active') row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
      const status = row.querySelector<HTMLElement>('[data-step-status]');
      if (status) status.textContent = status.dataset[state] ?? '';
      gsap.to(row.querySelector('[data-row-body]') ?? row, { opacity: opacity[state], duration: instant ? 0 : SWAP, ease: EASE, overwrite: true });
      gsap.to(all(row, '[data-marker-active]'), { opacity: state === 'active' ? 1 : 0, duration: instant ? 0 : 0.3, overwrite: true });
      gsap.to(all(row, '[data-marker-done]'), { opacity: state === 'done' ? 1 : 0, duration: instant ? 0 : 0.3, overwrite: true });
    });
    // The new screen fades in over the old one, so a device is never empty.
    devices.forEach((screens) => {
      const next = screens[index];
      if (!next) return;
      screens.forEach((screen, position) => {
        if (screen !== next) gsap.killTweensOf(screen);
        gsap.set(screen, { zIndex: screen === next ? 2 : position === previous ? 1 : 0 });
      });
      gsap.to(next, { autoAlpha: 1, duration: instant ? 0 : SWAP, ease: 'power1.inOut', overwrite: true, onComplete: () => {
        if (active !== index) return;
        screens.forEach((screen) => { if (screen !== next) gsap.set(screen, { autoAlpha: 0 }); });
      } });
    });
  };
  measure();
  select(0, true);

  gsap.to(fill, { scaleY: 1, ease: 'none', scrollTrigger: {
    trigger: track,
    start: () => `top+=${centre(rows[0])} center`,
    end: () => `top+=${centre(rows[rows.length - 1])} center`,
    scrub: SCRUB, invalidateOnRefresh: true, markers, onRefresh: measure,
  } });
  // The active row is the one under the screen centre, read from layout on every update,
  // so it is right after any jump (keyboard, label click, restored scroll).
  let trackTop = 0;
  let rowTops: number[] = [];
  const pick = (scroll: number) => {
    const centre = scroll + window.innerHeight / 2 - trackTop;
    let index = 0;
    for (let i = 1; i < rowTops.length; i++) if (centre >= rowTops[i]) index = i;
    select(index);
  };
  ScrollTrigger.create({
    trigger: track, start: 'top bottom', end: 'bottom top', markers,
    onRefresh: (self) => {
      trackTop = track.getBoundingClientRect().top + self.scroll();
      rowTops = rows.map((row) => row.offsetTop);
      pick(self.scroll());
    },
    onUpdate: (self) => pick(self.scroll()),
  });

  const jumps = rows.map((row) => {
    const button = row.querySelector<HTMLButtonElement>('[data-row-jump]');
    if (!button) return undefined;
    button.hidden = false;
    const click = () => {
      const rect = row.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2, behavior: 'smooth' });
    };
    button.addEventListener('click', click);
    return () => { button.removeEventListener('click', click); button.hidden = true; };
  });
  return () => {
    jumps.forEach((undo) => undo?.());
    line.remove();
    const animated = [...devices.flat(), ...rows.flatMap((row) => [row.querySelector('[data-row-body]') ?? row, ...all(row, '[data-marker-active], [data-marker-done]')])];
    gsap.killTweensOf(animated);
    gsap.set(animated, { clearProps: 'all' });
    rows.forEach((row, index) => {
      row.dataset.state = index === 0 ? 'active' : 'inactive';
      if (index === 0) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
      const status = row.querySelector<HTMLElement>('[data-step-status]');
      if (status) status.textContent = status.dataset[index === 0 ? 'active' : 'inactive'] ?? '';
    });
  };
}
