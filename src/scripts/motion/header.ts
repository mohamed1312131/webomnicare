import { gsap } from 'gsap';
import type { HeroScene } from './hero';
import { markers } from './shared';

// A: transparent header over the hero, floating capsule once the hero lets go.
// Scrubbed crossfade of two layers: no strip, no snap, and the reverse is the same tween.
export function createHeader(hero: HeroScene): () => void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const full = header?.querySelector<HTMLElement>('.header-inner');
  const capsule = header?.querySelector<HTMLElement>('[data-header-capsule]');
  if (!header || !full || !capsule) return () => {};
  const wasSolid = header.hasAttribute('data-scrolled');
  header.removeAttribute('data-scrolled');
  header.removeAttribute('data-capsule');
  gsap.set(capsule, { autoAlpha: 0, y: -12 });
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      id: 'header', trigger: hero.scene,
      start: () => hero.release(), end: () => hero.release() + 0.2 * window.innerHeight,
      scrub: 0.3, invalidateOnRefresh: true, markers,
    },
  })
    // The two layers overlap for most of the range, so the header never blinks out.
    .to(full, { autoAlpha: 0, duration: 0.8 }, 0)
    .to(capsule, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.2);
  return () => { if (wasSolid) header.dataset.scrolled = ''; };
}
