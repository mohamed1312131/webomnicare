import { partnerForm } from '../content/partners';
import { setupPreviewForm } from './preview-form';

setupPreviewForm('[data-partner-form]', {
  errors: partnerForm.errors,
  validate: (control) => (control.validity.patternMismatch ? partnerForm.errors.phone : undefined),
  status: import.meta.env.PUBLIC_PARTNER_ENDPOINT ? partnerForm.pending : partnerForm.unavailable,
});

// « Demander une collaboration » under a partner row fills in the type of structure.
const type = document.querySelector<HTMLSelectElement>('[data-partner-form] select[name="type"]');
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-partner-type]')) {
  link.addEventListener('click', () => {
    if (!type || !link.dataset.partnerType) return;
    type.value = link.dataset.partnerType;
    type.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
