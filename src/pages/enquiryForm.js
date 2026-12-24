const labelByName = { name: "Name", email: "Email", interest: "Interest", message: "Additional details" };

export function enquiryFields(form) {
  return Array.from(new FormData(form), ([key, value]) => [labelByName[key] ?? key, String(value).trim()])
    .filter(([, value]) => value);
}

export function initializeEnquiryForm(form, status, source) {
  const buttons = [...form.querySelectorAll('[type="submit"]')];
  const controller = new AbortController();
  let lastPayload;
  let measured;
  let id;

  async function send(event) {
    event.preventDefault();
    if (buttons[0].disabled || !form.reportValidity()) return;
    const continueOnWhatsApp = event.submitter?.hasAttribute("data-whatsapp");

    const fields = enquiryFields(form);
    const academy = form.querySelector('#funding');
    const channel = academy ? 'academy' : source;
    const measure = form.querySelector('[data-measure]')?.checked;
    const payload = JSON.stringify([channel,fields]);
    if (lastPayload !== payload) {
      id = crypto.randomUUID();
      lastPayload = payload;
    }
    buttons.forEach(button => { button.disabled = true; });
    status.textContent = "Sending your enquiry…";

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, source: channel, fields }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (response.status === 409) lastPayload = undefined;
      if (!response.ok || typeof result.reference !== "string") {
        status.textContent = result.error || "We couldn't send your enquiry. Please try again.";
        return;
      }
      status.textContent = "Enquiry received. Your reference is " + result.reference + ".";
      if (academy) {
        status.textContent = 'Request received. Save your reference ' + result.reference + '. Your place is not yet confirmed. ';
        const steps = document.createElement('a');
        steps.href = '/academy/onboarding/';
        steps.textContent = 'Review next steps';
        steps.onclick = () => form.closest('dialog')?.close();
        status.append(steps);
        if (measure && measured !== result.reference) {
          measured = result.reference;
          try {
            window.gtag?.('event','academy_enquiry');
            window.fbq?.('trackCustom','AcademyEnquiry');
          } catch { /* Analytics must not prevent a receipt. */ }
        }
      }
      if (continueOnWhatsApp) {
        const link = document.createElement("a");
        const details = academy ? [] : fields.map(([label, value]) => label + ": " + value);
        const message = ["Hi JRs Device Care, I'd like to follow up on my enquiry.", "Reference: " + result.reference,
          "", ...details].join("\n");
        link.href = "https://wa.me/27716865256?text=" + encodeURIComponent(message);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.textDecoration = "underline";
        link.textContent = "Open WhatsApp ↗";
        status.append(" ", link);
      }
    } catch {
      if (!controller.signal.aborted) status.textContent = "We couldn't confirm your enquiry. Please try again.";
    } finally {
      buttons.forEach(button => { button.disabled = false; });
    }
  }

  form.addEventListener("submit", send);
  return () => {
    controller.abort();
    form.removeEventListener("submit", send);
  };
}

