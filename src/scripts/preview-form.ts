type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

// The form's messages, written on the <form> by its page (data-messages): they follow the
// language on screen, also after a change of language without a page load.
export interface Messages {
  required: string;
  email: string;
  consent: string;
  summary: string;
  phone?: string;
  pending: string;
  unavailable: string;
}

interface Options {
  validate?: (control: Control, messages: Messages) => string | undefined;
  // True when the form's endpoint is configured.
  endpoint: boolean;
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

export function setupPreviewForm(selector: string, { validate, endpoint }: Options) {
  const form = document.querySelector<HTMLFormElement>(selector);
  const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
  const summary = form?.querySelector('[data-error-summary]');
  const response = form?.querySelector('[data-preview-status], [data-join-status]');
  if (!form || !submit || !summary || !response) return;

  const controls = [...form.querySelectorAll<Control>('input[required], select[required], textarea[required]')];
  const messages = () => JSON.parse(form.dataset.messages ?? '{}') as Messages;
  const status = () => (endpoint ? messages().pending : messages().unavailable);

  function getError(control: Control): string {
    const errors = messages();
    const custom = validate?.(control, errors);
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
    summary.textContent = firstError ? messages().summary : '';
    if (firstError) {
      firstError.focus();
      return;
    }
    response.textContent = status();
  });

  // The language changed: the messages on screen follow.
  document.addEventListener('oc:language', () => {
    for (const control of controls) {
      if (control.hasAttribute('aria-invalid')) showError(control, getError(control));
    }
    if (summary.textContent) summary.textContent = messages().summary;
    if (response.textContent && !form.querySelector('[aria-invalid]')) response.textContent = status();
  });

  submit.disabled = false;
}
