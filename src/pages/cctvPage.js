import { enquiryFields, initializeEnquiryForm } from "./enquiryForm.js";


export function renderCctvPage(chrome, css, html) {
  return `<style>${chrome.css}\n${css}</style><!-- site-header -->${html}${chrome.footer}`;
}

export function initializeCctv(root) {
  const form = root?.querySelector("#cctvQuoteForm");
  if (!form) return;
  const status = root.querySelector("#cctvStatus");
  const whatsapp = root.querySelector("#cctvWhatsApp");
  const property = root.querySelector("#cctvProperty");
  const count = root.querySelector("#cctvCount");
  const channels = root.querySelector("#cctvChannels");
  const service = root.querySelector("#cctvService");
  const listeners = [];
  for (const link of root.querySelectorAll("[data-cctv-topic], [data-cctv-count]")) {
    const select = () => {
      if (link.dataset.cctvCount) {
        count.value = link.dataset.cctvCount;
        channels.value = link.dataset.cctvChannels ?? "";
        service.value = "Install my existing CCTV kit";
      }
      if (link.dataset.cctvTopic === "Residential CCTV installation") property.value = "Residential";
      if (link.dataset.cctvTopic === "Commercial CCTV installation") property.value = "Business / commercial";
      if (link.dataset.cctvTopic === "Install my existing CCTV kit") service.value = "Install my existing CCTV kit";
    };
    link.addEventListener("click", select);
    listeners.push(() => link.removeEventListener("click", select));
  }
  const openWhatsApp = () => {
    if (!form.reportValidity()) return;
    const message = enquiryFields(form).map(([label, value]) => label + ": " + value).join("\n");
    window.open("https://wa.me/27716865256?text=" + encodeURIComponent("CCTV installation enquiry\n\n" + message), "_blank", "noopener,noreferrer");
    status.textContent = "Continue in WhatsApp to review and send your enquiry.";
  };
  const disposeEnquiry = initializeEnquiryForm(form, status, "cctv");
  form.hidden = false;
  whatsapp.addEventListener("click", openWhatsApp);
  return () => {
    form.hidden = true;
    disposeEnquiry();
    whatsapp.removeEventListener("click", openWhatsApp);
    listeners.forEach(dispose => dispose());
  };
}

export function cctvSchema(origin) {
  return {"@context":"https://schema.org","@type":"Service","@id":origin+"/cctv/#service",name:"CCTV camera installation",serviceType:"Residential and commercial CCTV installation",url:origin+"/cctv/",provider:{"@type":"LocalBusiness","@id":origin+"/#business",name:"JRs Device Care"},areaServed:{"@type":"City",name:"Durban"},description:"CCTV camera installation, existing kit installation, system configuration and upgrade enquiries for homes and businesses in Durban."};
}
