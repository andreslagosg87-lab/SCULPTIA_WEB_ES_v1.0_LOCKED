(() => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const dialog = document.querySelector('[data-contact-dialog]');
  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('[data-form-status]');
  const submitButton = document.querySelector('[data-submit-contact]');
  let lastFocused = null;

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav?.classList.toggle('is-open', !isOpen);
  });

  nav?.addEventListener('click', event => {
    if (event.target.closest('a, button')) closeMenu();
  });

  const openDialog = trigger => {
    if (!dialog) return;
    lastFocused = trigger || document.activeElement;
    document.body.classList.add('dialog-open');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    setTimeout(() => dialog.querySelector('input')?.focus(), 0);
  };

  const closeDialog = () => {
    if (!dialog) return;
    document.body.classList.remove('dialog-open');
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    lastFocused?.focus?.();
  };

  document.querySelectorAll('[data-open-contact]').forEach(button => {
    button.addEventListener('click', () => openDialog(button));
  });

  document.querySelector('[data-close-contact]')?.addEventListener('click', closeDialog);

  dialog?.addEventListener('click', event => {
    if (event.target === dialog) closeDialog();
  });

  dialog?.addEventListener('cancel', event => {
    event.preventDefault();
    closeDialog();
  });

  const setStatus = (message, isError = false) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('error', isError);
  };

  const validateForm = () => {
    if (!form) return false;
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const value = field.value.trim();
      const fieldValid = value && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
      field.setAttribute('aria-invalid', String(!fieldValid));
      if (!fieldValid) valid = false;
    });
    return valid;
  };

  form?.addEventListener('input', event => {
    if (event.target.matches('[aria-invalid="true"]')) {
      event.target.removeAttribute('aria-invalid');
    }
  });

  form?.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus('');

    if (!validateForm()) {
      setStatus('Completa los campos obligatorios y verifica el correo.', true);
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const payload = Object.fromEntries(new FormData(form).entries());
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando…';

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'No fue posible enviar la solicitud.');

      form.reset();
      setStatus('Solicitud recibida. Sculptia responderá al correo indicado.');
      submitButton.textContent = 'Enviado';
      setTimeout(closeDialog, 1800);
    } catch (error) {
      setStatus(`${error.message} También puedes escribir a contacto@sculptia.cl.`, true);
      submitButton.disabled = false;
      submitButton.textContent = 'Enviar solicitud';
    }
  });
})();
