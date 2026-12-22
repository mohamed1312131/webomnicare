import { insurerForm } from '../content/insurers';
import { setupPreviewForm } from './preview-form';

setupPreviewForm('[data-insurer-form]', {
  errors: insurerForm.errors,
  validate: (control) => (control.validity.patternMismatch ? insurerForm.errors.phone : undefined),
  status: import.meta.env.PUBLIC_INSURER_ENDPOINT ? insurerForm.pending : insurerForm.unavailable,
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
