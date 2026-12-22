// Care network diagram (/assureurs/): the centre shows the role of the chosen actor.
// Click, hover and keyboard focus all choose; the last choice stays.
for (const network of document.querySelectorAll<HTMLElement>('[data-network]')) {
  const label = network.querySelector('[data-network-label]');
  const text = network.querySelector('[data-network-text]');
  const buttons = [...network.querySelectorAll<HTMLButtonElement>('[data-network-node]')];
  if (!label || !text) continue;

  const choose = (button: HTMLButtonElement) => {
    for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    label.textContent = button.dataset.label ?? '';
    text.textContent = button.dataset.text ?? '';
  };
  for (const button of buttons) {
    button.addEventListener('click', () => choose(button));
    button.addEventListener('focus', () => choose(button));
    button.addEventListener('pointerenter', () => choose(button));
  }
}
