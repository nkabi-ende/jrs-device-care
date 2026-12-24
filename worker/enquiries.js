export const enquiriesAddress = "enquiries@jrsdevicecare.co.za";
export const notificationSender = "notifications@alerts.jrsdevicecare.co.za";
const table = "website_enquiries";
const bodyLimit = 8192;
const createTable = `CREATE TABLE IF NOT EXISTS ${table} (
  id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL, details TEXT,
  received_at INTEGER NOT NULL DEFAULT (unixepoch()), notify_after INTEGER DEFAULT 0
)`;

const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const topics = {
  academy: "Academy admissions",
  intake: "Website intake",
  cctv: "CCTV installation quote",
  franchise: "Franchise enquiry",
};
const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const reference = id => "JRS-" + id;

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let raw = "";
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return JSON.parse(raw + decoder.decode());
    bytes += value.byteLength;
    if (bytes > bodyLimit) {
      await reader.cancel();
      return null;
    }
    raw += decoder.decode(value, { stream: true });
  }
}

function enquiryFrom(body) {
  if (typeof body?.id !== "string" || !uuid.test(body.id) ||
      typeof body.source !== "string" || !Object.hasOwn(topics, body.source) ||
      !Array.isArray(body.fields) || body.fields.length > 24) return null;
  const fields = new Map();
  for (const pair of body.fields) {
    if (!Array.isArray(pair) || pair.length !== 2 || pair.some(item => typeof item !== "string")) return null;
    const [label, value] = pair.map(item => item.trim());
    if (!label || label.length > 80 || /[\r\n:]/.test(label) || value.length > 1200 || fields.has(label)) return null;
    if (value) fields.set(label, value);
  }
  const name = fields.get("Name") ?? "";
  const phone = fields.get("Phone") ?? "";
  const email = fields.get("Email");
  if (!name || name.length > 150 || /[\r\n]/.test(name) ||
      !/^\+?[\d ()-]{7,32}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) ||
      (email && (email.length > 254 || !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email))) ||
      (body.source === "intake" && (!email || !fields.has("Interest") || !fields.has("Location"))) ||
      (body.source === "cctv" && ["Location", "Property", "Camera count", "Service"].some(label => !fields.has(label))) ||
      (body.source === "franchise" && ["Location", "Partner type", "Site status", "Experience"].some(label => !fields.has(label)))) return null;
  if (body.source === 'academy' && (!email || fields.get('Admissions consent') !== 'Yes' ||
      ['Interest','Location','Course level','Preferred intake','Funding plan'].some(key => !fields.has(key)))) return null;
  return { source: body.source, fields: [...fields] };
}

async function deliver(env, id) {
  const db = env.ACADEMY_LEADS;
  try {
    const lease = Math.floor(Date.now() / 1000) + 900;
    const job = await db.prepare(`UPDATE ${table} SET notify_after = ?
      WHERE id = ? AND notify_after <= unixepoch() AND details IS NOT NULL
      RETURNING details, received_at`).bind(lease, id).first();
    if (!job) return;
    const { source, fields } = JSON.parse(job.details);
    const email = new Map(fields).get("Email");
    const ref = reference(id);
    await env.ACADEMY_EMAIL.send({
      from: { email: notificationSender, name: "JRs Device Care" },
      to: enquiriesAddress,
      ...(email ? { replyTo: email } : {}),
      subject: `New JRs enquiry | ${topics[source]} | ${ref}`,
      text: [ref, new Date(job.received_at * 1000).toISOString(), "", ...fields.map(([label, value]) => `${label}: ${value}`)].join("\n"),
    });
    await db.prepare(`UPDATE ${table} SET details = NULL, notify_after = NULL WHERE id = ? AND notify_after = ?`)
      .bind(id, lease).run();
  } catch {
    console.warn("Website enquiry delivery pending", reference(id));
  }
}

export async function retryEnquiries(env) {
  const db = env.ACADEMY_LEADS;
  if (!db || !env.ACADEMY_EMAIL) return;
  const [, , pending] = await db.batch([
    db.prepare(createTable),
    db.prepare(`DELETE FROM ${table} WHERE received_at < unixepoch() - 2592000`),
    db.prepare(`SELECT id FROM ${table} WHERE notify_after <= unixepoch() ORDER BY notify_after, received_at LIMIT 10`),
  ]);
  await Promise.all(pending.results.map(({ id }) => deliver(env, id)));
}

export async function submitEnquiry(request, env, ctx) {
  if (request.method !== "POST") return reply(405, { error: "Use POST to send an enquiry." });
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, { error: "Invalid origin." });
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json")
    return reply(415, { error: "Expected JSON." });
  if (Number(request.headers.get("Content-Length")) > bodyLimit) return reply(413, { error: "Enquiry is too large." });

  const body = await readBody(request).catch(() => null);
  const enquiry = enquiryFrom(body);
  if (!enquiry) return reply(400, { error: "Please check the form fields, including your phone number, and try again." });

  const id = body.id.toLowerCase();
  const db = env.ACADEMY_LEADS;
  try {
    if (!db || !env.ACADEMY_EMAIL || !env.ENQUIRY_RATE_LIMIT) throw new Error("Missing enquiry bindings");
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    if (!(await env.ENQUIRY_RATE_LIMIT.limit({ key: ip })).success)
      return reply(429, { error: "Too many attempts. Please wait a minute and try again." });

    const details = JSON.stringify(enquiry);
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(details));
    const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    const [, , stored] = await db.batch([
      db.prepare(createTable),
      db.prepare(`INSERT INTO ${table} (id, fingerprint, details) VALUES (?, ?, ?) ON CONFLICT(id) DO NOTHING`)
        .bind(id, fingerprint, details),
      db.prepare(`SELECT fingerprint FROM ${table} WHERE id = ?`).bind(id),
    ]);
    if (stored.results[0]?.fingerprint !== fingerprint)
      return reply(409, { error: "The form details changed. Please try sending again." });
  } catch {
    return reply(503, { error: "We couldn't save your enquiry. Please try again or contact us directly." });
  }

  ctx.waitUntil(deliver(env, id));
  return reply(202, { reference: reference(id) });
}
