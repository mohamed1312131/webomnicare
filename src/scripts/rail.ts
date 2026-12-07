// Sideways card rails ([data-rail]). The browser scrolls and snaps; this script only adds
// the arrow buttons and dragging with a mouse. Without it the rail still scrolls.
const DRAG_START = 6;
const SETTLE_MS = 450;

for (const rail of document.querySelectorAll<HTMLElement>('[data-rail]')) {
  const arrows = rail.parentElement?.querySelector<HTMLElement>('[data-rail-arrows]');
  const buttons = [...(arrows?.querySelectorAll<HTMLButtonElement>('[data-rail-step]') ?? [])];
  const slides = [...rail.children] as HTMLElement[];
  const direction = getComputedStyle(rail).direction === 'rtl' ? -1 : 1;
  const behavior = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
  // Distance between two cards.
  const pitch = () => (slides.length > 1 ? Math.abs(slides[1].offsetLeft - slides[0].offsetLeft) : rail.clientWidth);

  const update = () => {
    const position = Math.abs(rail.scrollLeft);
    const end = rail.scrollWidth - rail.clientWidth;
    for (const button of buttons) button.disabled = Number(button.dataset.railStep) < 0 ? position <= 1 : position >= end - 1;
  };
  for (const button of buttons) {
    button.addEventListener('click', () => rail.scrollBy({ left: direction * Number(button.dataset.railStep) * pitch(), behavior: behavior() }));
  }
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  if (arrows) arrows.hidden = false;
  update();

  // Mouse drag. Touch and trackpads already scroll the rail natively.
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startLeft = 0;
  let settle = 0;
  rail.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startLeft = rail.scrollLeft;
  });
  window.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const travel = event.clientX - startX;
    if (!moved && Math.abs(travel) < DRAG_START) return;
    moved = true;
    window.clearTimeout(settle);
    rail.dataset.dragging = '';
    rail.scrollLeft = startLeft - travel;
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    if (!moved) return;
    // Glide to the nearest card, then hand snapping back to the browser.
    const step = pitch();
    rail.scrollTo({ left: Math.round(rail.scrollLeft / step) * step, behavior: behavior() });
    settle = window.setTimeout(() => delete rail.dataset.dragging, SETTLE_MS);
  };
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  // A drag must not open the card under the pointer.
  rail.addEventListener('click', (event) => {
    if (!moved) return;
    moved = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  rail.addEventListener('dragstart', (event) => event.preventDefault());
}
