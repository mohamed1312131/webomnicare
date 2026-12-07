import { gsap } from 'gsap';

export const markers = new URLSearchParams(window.location.search).has('motion-debug');
// Scrub smoothing in seconds: long enough to hide wheel steps, short enough to feel attached.
export const SCRUB = 0.6;
// Closest built-in match for the site easing token cubic-bezier(0.32, 0.72, 0, 1).
export const EASE = 'power3.out';
// W-7 tokens, read once from tokens.css.
export const SWAP = token('--oc-duration-reveal', 500) / 1000;
export const STAGGER = token('--oc-stagger', 60) / 1000;

export const all = <T extends Element = HTMLElement>(root: ParentNode, selector: string) =>
  [...root.querySelectorAll<T>(selector)];

export function token(name: string, fallback: number): number {
  const value = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(value) ? value : fallback;
}

// Opacity read through GSAP so in-flight tweens are taken into account.
export const opacityOf = (element: Element) => Number(gsap.getProperty(element, 'opacity'));
