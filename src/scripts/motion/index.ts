import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createCircle } from './circle';
import { createDoctorScene } from './doctors';
import { createHeader } from './header';
import { createHero, type HeroScene } from './hero';
import { createHandoff, createPrivacy, createReveal } from './sections';
import { adjustPlace, restorePlace } from '../language-place';

// One motion system: GSAP + ScrollTrigger, desktop only, never under reduced motion.
// Stages are pinned by CSS position: sticky under html[data-motion]; without this
// script (mobile, reduced motion, no JavaScript) every page stays a plain static page.
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const root = document.documentElement;

// The language changed inside the page (src/scripts/language-swap.ts): texts have new heights.
// Registered before the scenes, so each scene's own listener runs after the new measure.
document.addEventListener('oc:language-placed', () => {
  if (root.hasAttribute('data-motion')) finish(true);
});

gsap.matchMedia().add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
  root.dataset.motion = '';
  const cleanups: (() => void)[] = [];
  let hero: HeroScene | undefined;
  // Scenes are created in document order.
  for (const element of document.querySelectorAll<HTMLElement>('[data-scene], [data-reveal]')) {
    switch (element.dataset.scene) {
      case 'hero': hero = createHero(element); break;
      case 'handoff': cleanups.push(createHandoff(element)); break;
      case 'circle': cleanups.push(createCircle(element)); break;
      case 'privacy': cleanups.push(createPrivacy(element)); break;
      case 'doctor': cleanups.push(createDoctorScene(element)); break;
      default: cleanups.push(createReveal(element));
    }
  }
  if (hero) cleanups.push(hero.cleanup, createHeader(hero));
  settle();
  return () => {
    cleanups.forEach((cleanup) => cleanup());
    delete root.dataset.motion;
  };
});

// A page opened in the middle (reload, back, anchor link) is held blank by page-hold.js.
// Put every scene straight into the state of the current scroll position, then show the page:
// no catching-up from the top, no chapter crossfade.
function settle() {
  // After a change of language the page opens at the visitor's place, in the same frame.
  if (restorePlace()) {
    finish(true);
    adjustPlace();
    ScrollTrigger.update();
    root.removeAttribute('data-motion-pending');
    return;
  }
  if (!root.hasAttribute('data-motion-pending')) return;
  requestAnimationFrame(() => {
    finish(false);
    requestAnimationFrame(() => root.removeAttribute('data-motion-pending'));
  });
}

function finish(reveals: boolean) {
  ScrollTrigger.refresh();
  // Finish the scrub smoothing at once (getTween gives nothing useful for triggers without scrub).
  for (const trigger of ScrollTrigger.getAll()) {
    const scrub = trigger.getTween() as gsap.core.Tween | undefined;
    if (scrub && typeof scrub.progress === 'function') scrub.progress(1);
  }
  ScrollTrigger.update();
  // Finish the state changes those scenes just started (chapter text, phone screen, rows),
  // delayed ones included. Scrubbed timelines are paused. Scroll reveals keep their fade,
  // except after a change of language, where the text on screen must not fade in again.
  for (const tween of gsap.globalTimeline.getChildren(false, true, false)) {
    if ((tween.scrollTrigger && !reveals) || tween.paused() || tween.totalProgress() >= 1) continue;
    if ((tween as gsap.core.Tween).targets().some((target) => target instanceof Element)) tween.progress(1);
  }
}

// Fonts and images change heights: measure again once they are in.
void document.fonts.ready.then(() => ScrollTrigger.refresh());
if (!root.hasAttribute('data-motion')) root.removeAttribute('data-motion-pending');
if (document.readyState !== 'complete') window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
