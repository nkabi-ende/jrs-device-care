import pdf from "../public/academy-media/course-guide.pdf";

import { enquiriesAddress, notificationSender } from "./enquiries.js";
const restUrl = "https://ysvpgilqqaedtcbybiik.supabase.co/rest/v1/academy_prospectus_requests?on_conflict=id";
const table = "academy_prospectus_requests";
const now = "unixepoch()";
const learnerTable = "academy_prospectus_email_deliveries";
const createLearnerTable = `CREATE TABLE IF NOT EXISTS ${learnerTable} (
  id TEXT PRIMARY KEY, send_after INTEGER DEFAULT 0, attempts INTEGER NOT NULL DEFAULT 0,
  sent_at INTEGER
)`;
const maxAttempts = 5;
const guideUrl = "https://jrsdevicecare.co.za/academy-media/course-guide.pdf?v=2027-13990";
const filename = "JRs-Academy-Prospectus.pdf";
const createTable = `CREATE TABLE IF NOT EXISTS ${table} (
  id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL,
  requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  notify_after INTEGER DEFAULT 0, sync_after INTEGER DEFAULT 0
)`;

function leadFrom(body) {
  const field = key => typeof body?.[key] === "string" ? body[key].trim() : "";
  const id = field("id"), full_name = field("name"), email = field("email"), phone = field("phone");
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id) ||
      full_name.length < 2 || full_name.length > 150 || /[\r\n]/.test(full_name) ||
      !/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(email) || email.length > 254 ||
      !/^\+?[\d ()-]{7,32}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) return null;
  return { id, full_name, email, phone };
}

async function notify(env, lead) {
  if (env.JRS_ZOHO_FLOW_URL) {
    const result = await fetch(env.JRS_ZOHO_FLOW_URL, {
      method: "POST", headers: { "Content-Type": "application/json" }, redirect: "error",
      body: JSON.stringify({ event: "academy.prospectus_requested", recipient: enquiriesAddress, ...lead }),
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) throw new Error("Zoho Flow did not accept the notification");
    return;
  }
  await env.ACADEMY_EMAIL.send({
    from: { email: notificationSender, name: "JRs Device Care Academy" }, to: enquiriesAddress,
    subject: "Academy prospectus request",
    replyTo: lead.email,
    text: ["A learner requested the 16-page Academy prospectus.", "", lead.full_name, lead.email, lead.phone,
      "", "Request ID: " + lead.id].join("\n"),
  });
}

async function syncToSupabase(env, lead) {
  const key = env.JRS_SUPABASE_SERVICE_KEY;
  const response = await fetch(restUrl, {
    method: "POST", headers: { apikey: key, Authorization: "Bearer " + key,
      "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=minimal" },
    body: JSON.stringify(lead), signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("JRs Supabase did not accept the request");
}

// Claim each persisted job before delivery so that cron, duplicate submissions and retries can overlap.
async function deliver(env, channel, id) {
  const db = env.ACADEMY_LEADS;
  const column = channel === "email" ? "notify_after" : "sync_after";
  if (channel === "supabase" && !env.JRS_SUPABASE_SERVICE_KEY) return;
  if (channel === "email" && !env.JRS_ZOHO_FLOW_URL && !env.ACADEMY_EMAIL) return;
  const lease = Math.floor(Date.now() / 1000) + 900;
  const lead = await db.prepare(`UPDATE ${table} SET ${column} = ? WHERE id = ? AND ${column} <= ${now}
    RETURNING id, full_name, email, phone, requested_at`).bind(lease, id).first();
  if (!lead) return;
  try {
    if (channel === "email") await notify(env, lead);
    else await syncToSupabase(env, lead);
    await db.prepare(`UPDATE ${table} SET ${column} = NULL WHERE id = ? AND ${column} = ?`).bind(id, lease).run();
  } catch {
    // Keep the row pending after the lease expires. Never log a learner's contact details.
    console.warn("Academy prospectus delivery pending", channel);
  }
}

// The applicant email is independent of staff notification and Supabase sync.
// Only new submissions populate this outbox; existing leads are not bulk emailed.
async function deliverLearner(env, id) {
  if (!env.ACADEMY_PROSPECTUS_EMAIL) return "unavailable";
  const db = env.ACADEMY_LEADS;
  const lease = Math.floor(Date.now() / 1000) + 900;
  try {
    const job = await db.prepare(`UPDATE ${learnerTable} SET send_after = ?, attempts = attempts + 1
      WHERE id = ? AND send_after <= ${now} AND attempts < ?
      RETURNING attempts`).bind(lease, id, maxAttempts).first();
    if (!job) {
      const state = await db.prepare(`SELECT send_after, sent_at FROM ${learnerTable} WHERE id = ?`).bind(id).first();
      return state?.sent_at ? "accepted" : state?.send_after != null ? "pending" : "unavailable";
    }
    const lead = await db.prepare(`SELECT email FROM ${table} WHERE id = ?`).bind(id).first();
    if (!lead) throw new Error("Missing prospectus lead");
    try {
      await env.ACADEMY_PROSPECTUS_EMAIL.send({
        from: { email: notificationSender, name: "JRs Device Care Academy" },
        to: lead.email,
        replyTo: enquiriesAddress,
        subject: "Your JRs Device Care Academy prospectus",
        text: [
          "Thank you for your interest in JRs Device Care Academy.",
          "",
          "Your full 16-page prospectus is attached. It covers the courses, fees, starter kits, workshops and enrolment information.",
          "Download it again here: " + guideUrl,
          "",
          "To ask about your preferred course or intake, reply to this email or contact our team at " + enquiriesAddress + ".",
          "",
          "JRs Device Care Academy | Durban",
          "If you did not request this prospectus, you can ignore this email.",
        ].join("\n"),
        attachments: [{ content: pdf, filename, type: "application/pdf", disposition: "attachment" }],
      });
    } catch (error) {
      // Permanent delivery errors should not be retried. Transient ones use a bounded lease.
      const permanent = ["E_RECIPIENT_NOT_ALLOWED", "E_SENDER_NOT_VERIFIED", "E_INVALID_RECIPIENT"].includes(error?.code);
      if (permanent || job.attempts >= maxAttempts) {
        await db.prepare(`UPDATE ${learnerTable} SET send_after = NULL WHERE id = ? AND send_after = ?`).bind(id, lease).run();
        console.warn("Academy applicant email unavailable", error?.code || "send_failed");
        return "unavailable";
      }
      console.warn("Academy applicant email pending", error?.code || "send_failed");
      return "pending";
    }
    await db.prepare(`UPDATE ${learnerTable} SET send_after = NULL, sent_at = ${now} WHERE id = ? AND send_after = ?`).bind(id, lease).run();
    return "accepted";
  } catch {
    console.warn("Academy applicant email state unavailable");
    return "pending";
  }
}

async function readLimitedJson(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let count = 0, raw = "";
  const decoder = new TextDecoder();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return JSON.parse(raw + decoder.decode());
    count += value.byteLength;
    if (count > 4096) {
      await reader.cancel();
      return null;
    }
    raw += decoder.decode(value, { stream: true });
  }
}

export async function retryProspectusDeliveries(env) {
  const db = env.ACADEMY_LEADS;
  if (!db) return;
  await db.batch([db.prepare(createTable), db.prepare(createLearnerTable)]);
  if (env.ACADEMY_PROSPECTUS_EMAIL) {
    // Finish any final lease left behind by a terminated Worker.
    await db.prepare(`UPDATE ${learnerTable} SET send_after = NULL WHERE attempts >= ? AND send_after <= ${now}`).bind(maxAttempts).run();
    const { results } = await db.prepare(`SELECT id FROM ${learnerTable} WHERE send_after <= ${now} AND attempts < ? ORDER BY send_after LIMIT 10`).bind(maxAttempts).all();
    await Promise.all(results.map(({ id }) => deliverLearner(env, id)));
  }
  for (const [channel, column, enabled] of [
    ["email", "notify_after", env.JRS_ZOHO_FLOW_URL || env.ACADEMY_EMAIL],
    ["supabase", "sync_after", env.JRS_SUPABASE_SERVICE_KEY],
  ]) {
    if (!enabled) continue;
    const { results } = await db.prepare(`SELECT id FROM ${table} WHERE ${column} <= ${now} ORDER BY ${column},requested_at LIMIT 10`).all();
    for (const { id } of results) await deliver(env, channel, id);
  }
}

export async function downloadProspectus(request, env, ctx) {
  const fail = (message, status) => new Response(message, { status, headers: { "Cache-Control": "no-store" } });
  if (request.method !== "POST") return fail("Submit the Academy form to download.", 405);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return fail("Invalid origin.", 403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return fail("Expected JSON.", 415);
  if (Number(request.headers.get("Content-Length")) > 4096) return fail("Request too large.", 413);
  const lead = leadFrom(await readLimitedJson(request).catch(() => null));
  if (!lead) return fail("Please check your name, email and phone number.", 400);
  const db = env.ACADEMY_LEADS;
  try {
    if (!db || !env.PROSPECTUS_RATE_LIMIT) throw new Error("Missing prospectus bindings");
    const ip = request.headers.get("CF-Connecting-IP") || "local";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(lead.email.toLowerCase()));
    const recipient = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
    for (const key of ["ip:" + ip, "recipient:" + recipient]) {
      if (!(await env.PROSPECTUS_RATE_LIMIT.limit({ key })).success)
        return fail("Too many attempts. Please try again shortly.", 429);
    }
    const [, , , stored] = await db.batch([
      db.prepare(createTable),
      db.prepare(createLearnerTable),
      db.prepare(`INSERT INTO ${table} (id, full_name, email, phone) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING`)
        .bind(lead.id, lead.full_name, lead.email, lead.phone),
      db.prepare(`SELECT full_name,email,phone FROM ${table} WHERE id=?`).bind(lead.id),
    ]);
    const row = stored.results[0];
    if (!row || row.full_name !== lead.full_name || row.email !== lead.email || row.phone !== lead.phone)
      return fail("Submit a fresh request for these details.", 409);
    await db.prepare(`INSERT INTO ${learnerTable} (id) VALUES (?) ON CONFLICT(id) DO NOTHING`).bind(lead.id).run();
  } catch {
    return fail("Unable to save your request. Please try again.", 503);
  }
  ctx.waitUntil(Promise.all([deliver(env, "email", lead.id), deliver(env, "supabase", lead.id)]));
  const emailStatus = await deliverLearner(env, lead.id);
  return new Response(pdf, { headers: {
    "X-Prospectus-Email": emailStatus,
    "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="JRs-Academy-Prospectus.pdf"',
    "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff",
  } });
}

