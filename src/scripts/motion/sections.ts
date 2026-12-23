import { gsap } from 'gsap';
import { all, EASE, markers, SCRUB, STAGGER, SWAP, token } from './shared';

// Each helper returns a cleanup that runs after GSAP has reverted its own tweens (window
// resized below desktop, reduced motion switched on): nothing may stay dimmed or shifted.

// C: the next section's eyebrow and title rise while the hero card leaves.
export function createHandoff(section: HTMLElement): () => void {
  const items = all(section, '[data-handoff-intro]');
  if (!items.length) return () => {};
  gsap.set(items, { opacity: 0, y: token('--oc-handoff-reveal-lift', 60) });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
    id: 'handoff', trigger: section, start: 'top bottom', end: 'top 45%', scrub: SCRUB, markers,
  } })
    .to(items, { y: 0, duration: 0.8, stagger: 0.2, ease: 'sine.out' }, 0)
    .to(items, { opacity: 1, duration: 0.45, stagger: 0.2 }, 0.05);
  return () => gsap.set(items, { clearProps: 'opacity,transform' });
}

// E: one sentence lights up word by word while it crosses the screen.
export function createPrivacy(element: HTMLElement): () => void {
  let words: HTMLElement[] = [];
  let tween: gsap.core.Tween | undefined;
  const build = () => {
    tween?.scrollTrigger?.kill();
    tween?.kill();
    words = all(element, '[data-privacy-word]');
    if (!words.length) return;
    gsap.set(words, { opacity: token('--oc-privacy-start-opacity', 0.25) });
    tween = gsap.to(words, { opacity: 1, ease: 'none', stagger: 0.5, duration: 1, scrollTrigger: {
      trigger: element, start: 'top 82%', end: 'bottom 45%', scrub: SCRUB, markers,
    } });
  };
  build();
  // A change of language replaces the words (data-language-block): light the new ones.
  document.addEventListener('oc:language', build);
  return () => {
    document.removeEventListener('oc:language', build);
    gsap.set(words, { clearProps: 'opacity' });
  };
}

// E: section reveals. Played once so nothing disappears again on the way back up.
export function createReveal(element: HTMLElement): () => void {
  const index = Number(element.dataset.revealIndex ?? 0) || 0;
  gsap.set(element, { opacity: 0, y: token('--oc-reveal-lift', 16) });
  gsap.to(element, { opacity: 1, y: 0, duration: SWAP, delay: Math.min(index, 4) * STAGGER, ease: EASE, scrollTrigger: {
    trigger: element, start: 'top 92%', once: true, markers,
  } });
  return () => gsap.set(element, { clearProps: 'opacity,transform' });
}
