// A module of its own (no imports): its names stay private.
export {};

const header = document.querySelector<HTMLElement>('[data-site-header]');
const nav = header?.querySelector<HTMLElement>('[data-site-nav]');
const navHost = header?.querySelector<HTMLElement>('[data-nav-host]');
const triggers = [...(header?.querySelectorAll<HTMLButtonElement>('[data-menu-trigger]') ?? [])];
const menu = header?.querySelector<HTMLDialogElement>('[data-site-menu]');
const close = menu?.querySelector<HTMLButtonElement>('[data-menu-close]');
const menuNav = menu?.querySelector<HTMLElement>('[data-menu-nav]');
const desktop = window.matchMedia('(width >= 1024px)');

if (header?.hasAttribute('data-over-hero') && (!desktop.matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
  header.dataset.scrolled = '';
}

if (header && nav && navHost && triggers.length && menu && close && menuNav && typeof menu.showModal === 'function') {
  // The labels are written on the button, so they follow the language on screen.
  const setExpanded = (expanded: boolean) => {
    triggers.forEach((trigger) => {
      const label = (expanded ? trigger.dataset.closeLabel : trigger.dataset.openLabel) ?? '';
      trigger.setAttribute('aria-expanded', String(expanded));
      trigger.setAttribute('aria-label', label);
      if (!trigger.closest('[data-header-capsule]')) trigger.textContent = label;
    });
  };

  let openedBy: HTMLButtonElement | undefined;
  triggers.forEach((trigger) => trigger.addEventListener('click', () => {
    if (menu.open) return;
    openedBy = trigger;
    menuNav.append(nav);
    menu.showModal();
    setExpanded(true);
    close.focus();
  }));
  close.addEventListener('click', () => menu.close());
  menu.addEventListener('close', () => {
    navHost.append(nav);
    setExpanded(false);
    openedBy?.focus({ preventScroll: true });
  });
  desktop.addEventListener('change', () => { if (menu.open) menu.close(); });

  document.addEventListener('oc:language', () => setExpanded(menu.open));

  header.dataset.menuReady = '';
  triggers.forEach((trigger) => { trigger.hidden = false; });
}

document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a[data-pending-link]')) {
    event.preventDefault();
  }
});

if (header && !header.hasAttribute('data-over-hero')) {
  const fullHeader = header.querySelector<HTMLElement>('.header-inner');
  const updateCapsule = () => {
    const compact = window.scrollY > 80;
    header.toggleAttribute('data-capsule', compact);
    if (fullHeader) fullHeader.inert = compact && desktop.matches;
  };
  updateCapsule();
  window.addEventListener('scroll', updateCapsule, { passive: true });
}
