import { setupPreviewForm } from './preview-form';

setupPreviewForm('[data-insurer-form]', {
  validate: (control, messages) => (control.validity.patternMismatch ? messages.phone : undefined),
  endpoint: Boolean(import.meta.env.PUBLIC_INSURER_ENDPOINT),
});

// The call to action of each solution fills in « Solution souhaitée ».
const solution = document.querySelector<HTMLSelectElement>('[data-insurer-form] select[name="solution"]');
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-solution]')) {
  link.addEventListener('click', () => {
    if (!solution || !link.dataset.solution) return;
    solution.value = link.dataset.solution;
    solution.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
