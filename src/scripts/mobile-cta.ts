const bar = document.querySelector<HTMLElement>('[data-mobile-cta]');
const blockers = document.querySelectorAll('[data-site-footer], [data-mobile-cta-blocker]');

if (bar && blockers.length && 'IntersectionObserver' in window && 'ResizeObserver' in window) {
  const root = document.documentElement;
  const visibleBlockers = new Set<Element>();
  const visibilityObserver = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visibleBlockers.add(target);
      else visibleBlockers.delete(target);
    }
    bar.toggleAttribute('data-cta-blocked', visibleBlockers.size > 0);
  });
  const sizeObserver = new ResizeObserver(([entry]) => {
    const height = entry.borderBoxSize[0]?.blockSize ?? bar.offsetHeight;
    root.style.setProperty('--mobile-cta-reserve', `${height}px`);
  });
  root.dataset.mobileCtaReady = '';
  bar.dataset.ctaReady = '';
  blockers.forEach((blocker) => visibilityObserver.observe(blocker));
  sizeObserver.observe(bar);
}
