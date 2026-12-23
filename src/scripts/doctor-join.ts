import { setupPreviewForm } from './preview-form';

setupPreviewForm('[data-doctor-join]', {
  validate(control, messages) {
    if (control.id === 'specialty' && control instanceof HTMLSelectElement && control.selectedOptions[0]?.disabled) {
      return messages.pending;
    }
    return control.validity.patternMismatch ? messages.phone : undefined;
  },
  endpoint: Boolean(import.meta.env.PUBLIC_JOIN_ENDPOINT),
});
