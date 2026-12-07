type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface Options {
  errors: { required: string; email: string; consent: string; summary: string };
  validate?: (control: Control) => string | undefined;
  status: string;
}

function showError(control: Control, message: string) {
  const feedback = document.getElementById(`${control.id}-error`);
  const text = feedback?.querySelector('[data-field-error]');
  if (!feedback || !text) return;

  text.textContent = message;
  feedback.hidden = !message;

  const descriptionIds = new Set(control.getAttribute('aria-describedby')?.split(' ').filter(Boolean));
  if (message) {
    control.setAttribute('aria-invalid', 'true');
    descriptionIds.add(feedback.id);
  } else {
    control.removeAttribute('aria-invalid');
    descriptionIds.delete(feedback.id);
  }
  if (descriptionIds.size) {
    control.setAttribute('aria-describedby', [...descriptionIds].join(' '));
  } else {
    control.removeAttribute('aria-describedby');
  }
}

export function setupPreviewForm(selector: string, { errors, validate, status }: Options) {
  const form = document.querySelector<HTMLFormElement>(selector);
  const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
  const summary = form?.querySelector('[data-error-summary]');
  const response = form?.querySelector('[data-preview-status], [data-join-status]');
  if (!form || !submit || !summary || !response) return;

  const controls = [...form.querySelectorAll<Control>('input[required], select[required], textarea[required]')];

  function getError(control: Control): string {
    const custom = validate?.(control);
    if (custom) return custom;
    if (control instanceof HTMLInputElement && control.type === 'checkbox') {
      return control.checked ? '' : errors.consent;
    }
    if (!control.value.trim()) return errors.required;
    if (control.validity.typeMismatch) return errors.email;
    return '';
  }

  for (const control of controls) {
    control.addEventListener('input', () => {
      if (control.hasAttribute('aria-invalid')) showError(control, getError(control));
      summary.textContent = '';
      response.textContent = '';
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    response.textContent = '';
    let firstError: Control | undefined;
    for (const control of controls) {
      const message = getError(control);
      showError(control, message);
      if (message) firstError ??= control;
    }
    summary.textContent = firstError ? errors.summary : '';
    if (firstError) {
      firstError.focus();
      return;
    }
    response.textContent = status;
  });

  submit.disabled = false;
}
