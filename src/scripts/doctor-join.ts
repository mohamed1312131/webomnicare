import { doctorJoin } from '../content/doctors';
import { setupPreviewForm } from './preview-form';

setupPreviewForm('[data-doctor-join]', {
  errors: doctorJoin.errors,
  validate(control) {
    if (control.id === 'specialty' && control instanceof HTMLSelectElement && control.selectedOptions[0]?.disabled) {
      return doctorJoin.pending;
    }
    return control.validity.patternMismatch ? doctorJoin.errors.phone : undefined;
  },
  status: import.meta.env.PUBLIC_JOIN_ENDPOINT ? doctorJoin.pending : doctorJoin.unavailable,
});
