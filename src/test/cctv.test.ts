import { afterEach, describe, expect, it, vi } from "vitest";
import { initializeCctv, renderCctvPage, cctvSchema } from "../pages/cctvPage.js";
import { renderLandingHeader } from "../components/siteHeader.js";
import { getPageHead } from "../lib/pageHead.js";
import meta from "../pages/cctvMeta.json";
import html from "../pages/cctv.html?raw";

afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); document.body.innerHTML = ""; });

describe("CCTV service page", () => {
  it("renders the shared site header and CCTV-specific quote CTA", () => {
    const page = renderLandingHeader(renderCctvPage({ css: "", footer: "<footer>JRs</footer>" }, "", html), "/cctv/");
    expect(page).toContain('href="/cctv/" aria-current="page"');
    expect(page).toContain('href="#cctv-quote">Get a CCTV quote');
    expect(page).toContain('aria-label="CCTV page navigation"');
  });
  it("saves a prefilled CCTV enquiry before offering its WhatsApp link", async () => {
    document.body.innerHTML = html;
    const form = document.querySelector<HTMLFormElement>("#cctvQuoteForm")!;
    expect(form.hidden).toBe(true);
    const dispose = initializeCctv(document.body);
    expect(form.hidden).toBe(false);
    const send = vi.fn().mockResolvedValue(Response.json({ reference: "JRS-test" }, { status: 202 }));
    vi.stubGlobal("fetch", send);
    const whatsapp = form.querySelector<HTMLButtonElement>("[data-whatsapp]")!;
    whatsapp.click();
    expect(send).not.toHaveBeenCalled();
    document.querySelector<HTMLAnchorElement>('[data-cctv-topic="Residential CCTV installation"]')!.click();
    document.querySelector<HTMLAnchorElement>('[data-cctv-count="8 cameras"][data-cctv-channels="4 channels"]')!.click();
    const set = (id: string, value: string) => { document.querySelector<HTMLInputElement | HTMLSelectElement>("#" + id)!.value = value; };
    set("cctvName", "Test Customer");
    set("cctvPhone", "0710000000");
    set("cctvSuburb", "Newlands West");
    // JSDOM 20 dispatches a plain Event for button-triggered form submissions.
    const submit = new Event("submit", { bubbles: true, cancelable: true });
    Object.defineProperty(submit, "submitter", { value: whatsapp });
    form.dispatchEvent(submit);
    expect(form.querySelector('a[href*="wa.me"]')).toBeNull();
    await vi.waitFor(() => expect(form.querySelector('a[href*="wa.me"]')).not.toBeNull());
    expect(send).toHaveBeenCalledTimes(1);
    const url = new URL(form.querySelector<HTMLAnchorElement>('a[href*="wa.me"]')!.href);
    expect(url.hostname).toBe("wa.me");
    const message = url.searchParams.get("text");
    expect(message).toContain("Reference: JRS-test");
    expect(message).toContain("Property: Residential");
    expect(message).toContain("Camera count: 8 cameras");
    expect(message).toContain("Recorder channels: 4 channels");
    expect(message).toContain("Service: Install my existing CCTV kit");
    dispose?.();
    expect(form.hidden).toBe(true);
  });

  it("sends quote details directly and reuses the same submission ID on retry", async () => {
    document.body.innerHTML = html;
    const dispose = initializeCctv(document.body);
    const send = vi.fn()
      .mockResolvedValueOnce(Response.json({ error: "Please try again." }, { status: 503 }))
      .mockResolvedValueOnce(Response.json({ reference: "JRS-test" }, { status: 202 }));
    vi.stubGlobal("fetch", send);
    const values = {
      cctvName: "Test Customer", cctvPhone: "0710000000", cctvSuburb: "Newlands West",
      cctvProperty: "Residential", cctvCount: "8 cameras", cctvService: "Supply and install",
    };
    for (const [id, value] of Object.entries(values)) {
      document.querySelector<HTMLInputElement | HTMLSelectElement>("#" + id)!.value = value;
    }
    const button = document.querySelector<HTMLButtonElement>('#cctvQuoteForm [type="submit"]')!;
    const status = document.querySelector("#cctvStatus")!;
    button.click();
    await vi.waitFor(() => expect(status.textContent).toBe("Please try again."));
    button.click();
    await vi.waitFor(() => expect(status.textContent).toContain("JRS-test"));
    expect(send.mock.calls[0][0]).toBe("/api/enquiries");
    expect(send.mock.calls[0][1].body).toBe(send.mock.calls[1][1].body);
    expect(JSON.parse(send.mock.calls[1][1].body)).toMatchObject({
      source: "cctv",
      fields: expect.arrayContaining([["Property", "Residential"], ["Camera count", "8 cameras"]]),
    });
    dispose?.();
  });

  it("sets canonical, social card dimensions and service schema", () => {
    const head = getPageHead(meta, "/cctv/");
    expect(head.link[0].href).toBe("https://jrsdevicecare.co.za/cctv/");
    expect(head.meta).toContainEqual({ property: "og:image:type", content: "image/png" });
    expect(head.meta).toContainEqual({ property: "og:image:width", content: "1200" });
    expect(cctvSchema("https://jrsdevicecare.co.za").areaServed.name).toBe("Durban");
  });
});
