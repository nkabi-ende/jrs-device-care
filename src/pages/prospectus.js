const guidePath = '/academy-media/course-guide.pdf?v=2027-13990';
const filename = 'JRs-Academy-Prospectus.pdf';
const popupKey = 'jrs-academy-prospectus-v2';

function seenThisSession() {
  try { return sessionStorage.getItem(popupKey) === 'shown'; }
  catch { return false; }
}

function rememberPopup() {
  try { sessionStorage.setItem(popupKey, 'shown'); }
  catch { /* Private browsing may block storage. Manual CTAs remain available. */ }
}

export function initializeProspectus() {
  const dialog = document.querySelector('#prospectus-dialog');
  if (!dialog) return;
  const form = dialog.querySelector('form');
  const triggers = Array.from(document.querySelectorAll('[data-prospectus]'));
  const submit = form.querySelector('[type=submit]');
  const status = form.querySelector('[role=status]');
  const dismiss = dialog.querySelector('[data-dismiss]');
  const controller = new AbortController();
  let id;
  let previousDetails;
  let href;
  let emailStatus;
  let activeTrigger;
  let timer;

  function open(event) {
    clearTimeout(timer);
    if (dialog.open) return;
    // Never open another modal above an enquiry.
    if (document.querySelector('dialog[open]')) return;
    activeTrigger = event?.currentTarget ?? triggers[0];
    dialog.showModal();
    rememberPopup();
  }
  function close() {
    dialog.close();
  }
  function restoreFocus() {
    activeTrigger?.focus({ preventScroll: true });
  }

  function showDownload(message, url) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.textContent = 'Download the full prospectus';
    status.replaceChildren(message + ' ', link);
    return link;
  }

  async function download(event) {
    event.preventDefault();
    if (submit.disabled) return;
    const details = Object.fromEntries(new FormData(form));
    const signature = JSON.stringify(details);
    if (previousDetails !== signature) {
      id = crypto.randomUUID();
      if (href) URL.revokeObjectURL(href);
      href = undefined;
      emailStatus = undefined;
      previousDetails = signature;
    }
    submit.disabled = true;
    status.textContent = 'Preparing your 16-page prospectus…';
    try {
      // Re-submit the same request ID to retry pending delivery without creating a duplicate lead.
      if (!href || emailStatus !== 'accepted') {
        const response = await fetch('/api/academy/prospectus', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...details, id }), signal: controller.signal,
        });
        if (response.status === 400) {
          status.textContent = 'Please check your name, email address and phone number, then try again.';
          return;
        }
        if (response.status === 429) {
          showDownload('Too many attempts. Please wait a minute before requesting another email.', href || guidePath);
          return;
        }
        if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) throw Error();
        if (href) URL.revokeObjectURL(href);
        href = URL.createObjectURL(await response.blob());
        emailStatus = response.headers.get('X-Prospectus-Email');
      }
      const message = emailStatus === 'accepted'
        ? 'Your prospectus email has been accepted for delivery. Check your inbox or junk folder.'
        : emailStatus === 'pending'
          ? 'Your download is ready. Your email is queued for delivery.'
          : 'Your download is ready, but we could not confirm email delivery.';
      const link = showDownload(message, href);
      link.click();
    } catch {
      if (!controller.signal.aborted) {
        showDownload('We couldn’t confirm your request or send the email. You can download the guide now or try again.', href || guidePath);
      }
    } finally {
      submit.disabled = false;
    }
  }

  triggers.forEach(trigger => trigger.addEventListener('click', open));
  dismiss.addEventListener('click', close);
  dialog.addEventListener('close', restoreFocus);
  form.addEventListener('submit', download);

  const query = new URLSearchParams(window.location.search);
  if (query.get('prospectus') === '1') open();
  else if (!window.location.hash && !query.has('enquiry') && !seenThisSession()) {
    // Let visitors see the Academy page first. Don't interrupt another open dialogue.
    timer = setTimeout(() => {
      if (!document.hidden && !window.location.hash && !document.querySelector('dialog[open]')) open();
    }, 4500);
  }
  return () => {
    clearTimeout(timer);
    controller.abort();
    if (href) URL.revokeObjectURL(href);
    dialog.removeEventListener('close', restoreFocus);
    if (dialog.open) dialog.close();
    triggers.forEach(trigger => trigger.removeEventListener('click', open));
    dismiss.removeEventListener('click', close);
    form.removeEventListener('submit', download);
  };
}

