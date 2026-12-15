const fieldRules = [
  {
    id: 'contact-name',
    message: 'Please enter your full name.',
  },
  {
    id: 'contact-email',
    message: 'Please enter a valid email address.',
    validate: (field) => field.validity.typeMismatch,
  },
  {
    id: 'contact-subject',
    message: 'Please enter a subject.',
  },
  {
    id: 'contact-message',
    message: 'Please enter a message.',
  },
];

export function setupContactForm(root) {
  const form = root.querySelector('#contact-form');
  const feedback = root.querySelector('#contact-form-feedback');
  const submitButton = form.querySelector('button[type="submit"]');

  const clearFieldError = (field) => {
    const error = root.querySelector(`#${field.id}-error`);
    field.removeAttribute('aria-invalid');
    error.textContent = '';
  };

  const showFieldError = (field, message) => {
    const error = root.querySelector(`#${field.id}-error`);
    field.setAttribute('aria-invalid', 'true');
    error.textContent = message;
  };

  const validateForm = () => {
    let firstInvalidField = null;

    fieldRules.forEach((rule) => {
      const field = root.querySelector(`#${rule.id}`);
      const isInvalid = !field.value.trim() || (rule.validate && rule.validate(field));

      if (isInvalid) {
        showFieldError(field, !field.value.trim() ? rule.message : rule.message);
        firstInvalidField ||= field;
      } else {
        clearFieldError(field);
      }
    });

    return firstInvalidField;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = '';
    const firstInvalidField = validateForm();

    if (firstInvalidField) {
      feedback.textContent = 'Please correct the highlighted fields before preparing your message.';
      firstInvalidField.focus();
      return;
    }

    submitButton.disabled = true;
    feedback.textContent = 'Your form is complete. Message delivery is not connected yet; database submission integration will be implemented in a later backend step.';
  });

  fieldRules.forEach((rule) => {
    const field = root.querySelector(`#${rule.id}`);
    field.addEventListener('input', () => {
      clearFieldError(field);
      feedback.textContent = '';
      submitButton.disabled = false;
    });
  });
}
