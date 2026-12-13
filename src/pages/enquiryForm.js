const labelByName = { name: "Name", email: "Email", interest: "Interest", message: "Additional details" };

export function enquiryFields(form) {
  return Array.from(new FormData(form), ([key, value]) => [labelByName[key] ?? key, String(value).trim()])
    .filter(([, value]) => value);
}

export function initializeEnquiryForm(form, status, source) {
  const submit = form.querySelector('[type="submit"]');
  const controller = new AbortController();
  let lastPayload;
  let id;

  async function send(event) {
    event.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;

    const fields = enquiryFields(form);
    const payload = JSON.stringify(fields);
    if (lastPayload !== payload) {
      id = crypto.randomUUID();
      lastPayload = payload;
    }
    submit.disabled = true;
    status.textContent = "Sending your enquiry…";

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, source, fields }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (response.status === 409) lastPayload = undefined;
      if (!response.ok || typeof result.reference !== "string") {
        status.textContent = result.error || "We couldn't send your enquiry. Please try again.";
        return;
      }
      status.textContent = "Enquiry received. Your reference is " + result.reference + ".";
    } catch {
      if (!controller.signal.aborted) status.textContent = "We couldn't confirm your enquiry. Please try again.";
    } finally {
      submit.disabled = false;
    }
  }

  form.addEventListener("submit", send);
  return () => {
    controller.abort();
    form.removeEventListener("submit", send);
  };
}
