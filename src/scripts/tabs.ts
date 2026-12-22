// Tabs (/assureurs/: the three solutions, and inside OmniCare 360 its two spaces). Without
// JavaScript the tab list stays hidden and every panel shows one after the other.
// Keyboard: arrows, Home and End move between tabs (automatic activation). A link to a
// panel's id (#tpa…) opens that panel. Tab sets may nest: each one owns only its own list.
for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = list ? [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')] : [];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
  if (!list || !tabs.length || panels.some((panel) => !panel)) continue;

  const select = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      panels[i]!.hidden = !on;
    });
    if (focus) tabs[index]!.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const rtl = getComputedStyle(root).direction === 'rtl';
      const next = { ArrowRight: rtl ? index - 1 : index + 1, ArrowLeft: rtl ? index + 1 : index - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select((next + tabs.length) % tabs.length, true);
    });
  });
  list.hidden = false;
  root.dataset.tabsReady = '';
  const fromHash = () => panels.findIndex((panel) => panel!.id === location.hash.slice(1));
  select(Math.max(fromHash(), 0));
  addEventListener('hashchange', () => {
    const index = fromHash();
    if (index < 0) return;
    select(index);
    root.scrollIntoView();
  });
}
