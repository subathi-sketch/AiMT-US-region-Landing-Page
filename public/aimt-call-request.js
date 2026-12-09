const dialog = document.querySelector('[data-call-request-dialog]');
const form = document.querySelector('[data-call-request-form]');

if (dialog && typeof dialog.showModal === 'function') {
  const bookingPaths = new Set(['/en/book', '/fr/book']);

  document.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || link.origin !== location.origin || link.target === '_blank' ||
        !bookingPaths.has(link.pathname.replace(/\.html$/, ''))) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (!dialog.open) dialog.showModal();
  }, { capture: true });

  dialog.querySelector('[data-call-request-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

if (form) {
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[data-call-request-status]');
  const submitLabel = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;

    const request = Object.fromEntries(new FormData(form));
    request.locale = form.dataset.locale;
    form.setAttribute('aria-busy', 'true');
    button.disabled = true;
    button.textContent = form.dataset.pending;
    status.textContent = '';
    status.removeAttribute('data-error');

    try {
      const response = await fetch('/api/call-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      if (!response.ok) throw new Error('Request was not saved');
      form.reset();
      status.textContent = form.dataset.success;
    } catch {
      status.setAttribute('data-error', '');
      status.textContent = form.dataset.error;
    } finally {
      form.removeAttribute('aria-busy');
      button.textContent = submitLabel;
      button.disabled = false;
    }
  });
}
