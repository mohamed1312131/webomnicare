for (const root of document.querySelectorAll<HTMLElement>('[data-accordion]')) {
  const items = [...root.querySelectorAll<HTMLElement>(':scope > [data-accordion-item]')].flatMap((item) => {
    const button = item.querySelector<HTMLButtonElement>('button');
    const answer = item.querySelector<HTMLElement>('[data-answer]');
    const fallback = item.querySelector<HTMLElement>('[data-question-fallback]');
    return button && answer && fallback ? [{ button, answer, fallback }] : [];
  });

  function setExpanded(item: (typeof items)[number], expanded: boolean) {
    item.button.setAttribute('aria-expanded', String(expanded));
    item.answer.hidden = !expanded;
  }

  items.forEach((item, index) => {
    setExpanded(item, index === 0);
    item.button.hidden = false;
    item.fallback.hidden = true;
    item.button.addEventListener('click', () => {
      const expand = item.answer.hidden;
      if (expand && root.dataset.accordion === 'single') {
        items.filter((other) => other !== item).forEach((other) => setExpanded(other, false));
      }
      setExpanded(item, expand);
    });
  });
}
