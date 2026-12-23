import { gsap } from 'gsap';
import { all, EASE, markers, opacityOf, SCRUB, SWAP, token } from './shared';

// The pose a chapter settles on (its last step), as a share of the chapter.
const REST = 0.8;

// D: the dot and the arc are scrubbed; chapters, steps and phone screens are states,
// so exactly one chapter is on screen wherever the scroll stops. Each chapter shares its
// scroll equally between its steps, and the phone shows the screen of the current step.
export function createCircle(scene: HTMLElement): () => void {
  const point = scene.querySelector<SVGGElement>('.orbit-point');
  const arc = scene.querySelector<SVGCircleElement>('.orbit-arc');
  const copies = all(scene, '[data-circle-copy]');
  const phones = all(scene, '[data-circle-phone]');
  const buttons = all<HTMLButtonElement>(scene, '[data-circle-jump]');
  const count = copies.length;
  if (!point || !arc || !count || buttons.length !== count) return () => {};
  const labels = buttons.map((button) => button.firstElementChild as HTMLElement);
  const steps = copies.map((copy) => all(copy, '[data-circle-step]'));
  // phoneOf[chapter][step]: the screen of each step, from data-circle-phone="chapter-step".
  const phoneOf = steps.map((list, chapter) => list.map((_, step) => phones.find((phone) => phone.dataset.circlePhone === `${chapter}-${step}`)));
  if (phoneOf.flat().some((phone) => !phone)) return () => {};
  let screen = phoneOf[0][0]!;
  const dim = token('--oc-chapter-inactive-opacity', 0.35);
  const quiet = token('--oc-circle-label-inactive-opacity', 0.65);
  let active = 0;
  const lit = steps.map(() => 0);

  // Scale the copy with the circle when the screen is too short for the full-size circle.
  const orbit = scene.querySelector<HTMLElement>('.orbit');
  const full = token('--oc-circle-max-size', 600);
  const fit = () => { if (orbit) scene.style.setProperty('--oc-circle-fit', String(Math.min(1, orbit.offsetWidth / full))); };
  fit();

  buttons.forEach((button) => { button.hidden = false; });
  gsap.set(copies.slice(1), { opacity: 0 });
  gsap.set(phones.filter((phone) => phone !== screen), { autoAlpha: 0 });
  gsap.set(labels.slice(1), { opacity: quiet });
  gsap.set(steps.flat(), { opacity: dim, y: 6 });
  buttons[0].setAttribute('aria-current', 'step');

  // Phone: the new screen fades in over the old one, so the device is never empty.
  const display = (next: HTMLElement) => {
    if (next === screen) return;
    const previous = screen;
    screen = next;
    phones.forEach((phone) => {
      if (phone !== next) gsap.killTweensOf(phone);
      gsap.set(phone, { zIndex: phone === next ? 2 : phone === previous ? 1 : 0 });
    });
    gsap.to(next, { autoAlpha: 1, duration: SWAP, ease: 'power1.inOut', overwrite: true, onComplete: () => {
      if (screen !== next) return;
      phones.forEach((phone) => { if (phone !== next) gsap.set(phone, { autoAlpha: 0 }); });
    } });
  };
  // Steps up to the current one are lit; the current one is marked and drives the phone.
  const light = (chapter: number, amount: number, instant = false) => {
    display(phoneOf[chapter][amount - 1]!);
    if (lit[chapter] === amount) return;
    lit[chapter] = amount;
    steps[chapter].forEach((step, index) => {
      const on = index < amount;
      step.toggleAttribute('data-current', index === amount - 1);
      gsap.to(step, { opacity: on ? 1 : dim, y: on ? 0 : 6, duration: instant ? 0 : SWAP, ease: EASE, overwrite: true });
    });
  };
  const show = (index: number) => {
    active = index;
    buttons.forEach((button, position) => {
      if (position === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      gsap.to(labels[position], { opacity: position === index ? 1 : quiet, duration: SWAP, ease: EASE, overwrite: true });
    });
    // Text: the old chapter leaves first, then the new one rises in. Never two at once.
    copies.forEach((copy, position) => {
      if (position !== index) gsap.to(copy, { opacity: 0, duration: 0.16, ease: 'power1.out', overwrite: true });
    });
    const copy = copies[index];
    if (opacityOf(copy) < 0.05) gsap.set(copy, { y: 12 });
    gsap.to(copy, { opacity: 1, y: 0, duration: SWAP, delay: 0.14, ease: EASE, overwrite: true });
  };
  const sync = (progress: number) => {
    const local = Math.min(count - 0.0001, Math.max(0, progress) * count);
    const index = Math.floor(local);
    const entering = index !== active;
    if (entering) show(index);
    light(index, Math.min(steps[index].length, 1 + Math.floor((local - index) * steps[index].length)), entering);
  };

  // After a change of language the scene is measured again, which rewinds it without telling
  // anyone: show the chapter of the current scroll position again.
  const again = () => sync(timeline.progress());
  document.addEventListener('oc:language-placed', again);

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: () => sync(timeline.progress()),
    scrollTrigger: {
      id: 'circle', trigger: scene, start: 'top top', end: 'bottom bottom',
      scrub: SCRUB, invalidateOnRefresh: true, markers, onRefresh: fit,
      // Gentle and one-way: when a chapter is complete, settle on its rest pose in the
      // direction of travel. It never pulls back against the visitor.
      snap: {
        snapTo: (value, self) => {
          const local = value * count;
          const index = Math.min(count - 1, Math.floor(local));
          const part = local - index;
          const forward = (self?.direction ?? 1) > 0;
          const near = forward ? part > REST - 0.12 && part < REST : part > REST && part < REST + 0.16;
          return near ? (index + REST) / count : value;
        },
        duration: { min: 0.25, max: 0.5 }, delay: 0.15, ease: 'power1.inOut', inertia: false,
      },
    },
  });
  timeline
    .to(point, { rotation: 360, svgOrigin: '260 260', duration: 1 }, 0)
    .to(arc, { strokeDashoffset: 0, duration: 1 }, 0);
  light(0, 1, true);

  const handlers = buttons.map((button, index) => {
    const handler = () => {
      const trigger = timeline.scrollTrigger;
      if (!trigger) return;
      // A label opens its chapter on the first step.
      window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * (index + 0.5 / steps[index].length) / count, behavior: 'smooth' });
    };
    button.addEventListener('click', handler);
    return handler;
  });
  return () => {
    document.removeEventListener('oc:language-placed', again);
    gsap.killTweensOf([...copies, ...phones, ...labels, ...steps.flat()]);
    gsap.set([...copies, ...phones, ...labels, ...steps.flat()], { clearProps: 'all' });
    scene.style.removeProperty('--oc-circle-fit');
    steps.flat().forEach((step) => step.removeAttribute('data-current'));
    buttons.forEach((button, index) => {
      button.removeEventListener('click', handlers[index]);
      button.hidden = true;
      button.removeAttribute('aria-current');
    });
  };
}
