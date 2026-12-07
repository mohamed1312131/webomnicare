for (const root of document.querySelectorAll<HTMLElement>('[data-audience-toggle]')) {
  const list = root.querySelector<HTMLElement>(':scope > [data-tablist]');
  const tabs = [...(list?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? [])];
  const panels = tabs.map((tab) => (tab.getAttribute('aria-controls') ?? '').split(' ')
    .map((id) => document.getElementById(id)).filter((panel) => panel !== null));
  if (!list || !tabs.length || panels.some((group) => !group.length)) continue;
  const isHome = root.hasAttribute('data-home-toggle');

  function select(index: number) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      for (const panel of panels[position]) panel.hidden = !selected;
    });
  }

  panels.forEach((group, index) => group.forEach((panel) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
  }));
  const selectHash = () => {
    if (location.hash === '#medecins') select(1);
  };
  select(0);
  if (isHome) {
    selectHash();
    window.addEventListener('hashchange', selectHash);
    for (const door of document.querySelectorAll<HTMLAnchorElement>('a[data-audience]')) {
      door.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const index = door.dataset.audience === 'medecin' ? 1 : 0;
        select(index);
      });
    }
  }
  list.hidden = false;

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      const rtl = getComputedStyle(list).direction === 'rtl';
      const last = tabs.length - 1;
      let next = index;
      switch (event.key) {
        case 'Home': next = 0; break;
        case 'End': next = last; break;
        case 'ArrowRight': next += rtl ? -1 : 1; break;
        case 'ArrowLeft': next += rtl ? 1 : -1; break;
        default: return;
      }
      event.preventDefault();
      next = (next + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });
}
