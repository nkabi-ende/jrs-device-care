// Standalone regression tests; requires Node 22.15+ (native SQLite and module hooks).
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderAcademyPage, renderAcademyCourses } from '../src/pages/academyCourses.js';

const bytes = readFileSync(new URL('../public/academy-media/course-guide.pdf', import.meta.url));
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('/course-guide.pdf')) {
      return { format: 'module', shortCircuit: true, source: 'export default Uint8Array.from(Buffer.from(' + JSON.stringify(bytes.toString('base64')) + ', "base64")).buffer' };
    }
    return nextLoad(url, context);
  },
});
const { downloadProspectus, retryProspectusDeliveries } = await import('../worker/prospectus.js');

function makeDb() {
  const sqlite = new DatabaseSync(':memory:');
  return {
    sqlite,
    prepare(query) {
      let params = [];
      const prepare = () => sqlite.prepare(query);
      return {
        bind(...values) { params = values; return this; },
        async run() { return prepare().run(...params); },
        async all() { return { results: prepare().all(...params) }; },
        async first() { return prepare().get(...params) ?? null; },
        execute() { return /SELECT|RETURNING/i.test(query.trim().split(/\s+/)[0]) ? { results: prepare().all(...params) } : { results: [], ...prepare().run(...params) }; },
      };
    },
    async batch(statements) {
      sqlite.exec('BEGIN');
      try { const results = statements.map(statement => statement.execute()); sqlite.exec('COMMIT'); return results; }
      catch (e) { sqlite.exec('ROLLBACK'); throw e; }
    },
  };
}

const origin = 'https://jrsdevicecare.co.za';
const lead = { name: 'Test learner', email: 'learner@example.test', phone: '0710000000' };
function request(id, overrides = {}) {
  return new Request(origin + '/api/academy/prospectus', {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...lead, ...overrides }),
  });
}
function setup() {
  const internal = [], learners = [], pending = [];
  const env = {
    ACADEMY_LEADS: makeDb(),
    ACADEMY_EMAIL: { async send(email) { internal.push(email); } },
    ACADEMY_PROSPECTUS_EMAIL: { async send(email) { learners.push(email); } },
    PROSPECTUS_RATE_LIMIT: { async limit() { return {success:true}; } },
  };
  const ctx = { waitUntil(promise) { pending.push(promise); } };
  return { env, ctx, internal, learners, pending };
}

test('full guide is the one canonical PDF and the hero has a prospectus CTA', () => {
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
  assert.match(bytes.toString('latin1'), /\/Count\s+16\b/);
  const html = renderAcademyPage('<a class="btn outline" href="#curriculum">Compare all courses</a><!-- academy-courses --><!-- academy-intakes -->');
  assert.match(html, /data-prospectus>Download 16-page prospectus/);
  assert.match(renderAcademyCourses(), /Download &amp; email my prospectus/);
});

test('saves one lead, sends applicant attachment and notifies staff; duplicate does not resend', async () => {
  const { env, ctx, internal, learners, pending } = setup();
  const id = crypto.randomUUID();
  let response = await downloadProspectus(request(id), env, ctx);
  await Promise.all(pending);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Prospectus-Email'), 'accepted');
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
  assert.equal(internal[0].to, 'enquiries@jrsdevicecare.co.za');
  assert.equal(learners[0].to, lead.email);
  assert.equal(learners[0].replyTo, 'enquiries@jrsdevicecare.co.za');
  assert.deepEqual(Buffer.from(learners[0].attachments[0].content), bytes);
  response = await downloadProspectus(request(id), env, ctx);
  await Promise.all(pending);
  assert.equal(response.headers.get('X-Prospectus-Email'), 'accepted');
  assert.equal(learners.length, 1);
  assert.equal(internal.length, 1);
  assert.equal(env.ACADEMY_LEADS.sqlite.prepare('SELECT count(*) AS count FROM academy_prospectus_requests').get().count, 1);
});

test('keeps the download available if email fails and retries independently', async () => {
  const { env, ctx, internal, learners, pending } = setup();
  const real = env.ACADEMY_PROSPECTUS_EMAIL;
  env.ACADEMY_PROSPECTUS_EMAIL = { async send() { throw new Error('temporary provider failure'); } };
  const id = crypto.randomUUID();
  const response = await downloadProspectus(request(id), env, ctx);
  await Promise.all(pending);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Prospectus-Email'), 'pending');
  assert.equal(internal.length, 1);
  env.ACADEMY_PROSPECTUS_EMAIL = real;
  env.ACADEMY_LEADS.sqlite.prepare('UPDATE academy_prospectus_email_deliveries SET send_after=0 WHERE id=?').run(id);
  await retryProspectusDeliveries(env);
  assert.equal(learners.length, 1);
  assert.equal(internal.length, 1);
});

test('invalid email and rate limits prevent unwanted sends', async () => {
  const { env, ctx, learners } = setup();
  assert.equal((await downloadProspectus(request(crypto.randomUUID(), {email:'one@example.test,two@example.test'}), env, ctx)).status, 400);
  env.PROSPECTUS_RATE_LIMIT.limit = async () => ({success:false});
  assert.equal((await downloadProspectus(request(crypto.randomUUID()), env, ctx)).status, 429);
  assert.equal(learners.length, 0);
});

test('academy popup opens once after the delay and manual CTA can reopen it', async () => {
  const { initializeProspectus } = await import('../src/pages/prospectus.js');
  const storage = new Map();
  const trigger = new EventTarget();
  trigger.focus = () => {};
  const form = new EventTarget();
  form.querySelector = () => new EventTarget();
  const dialog = new EventTarget();
  const dismiss = new EventTarget();
  dialog.open = false;
  dialog.showModal = () => { dialog.open = true; };
  dialog.close = () => { dialog.open = false; };
  dialog.querySelector = selector => selector === 'form' ? form : dismiss;
  let timer;
  const before = { document: globalThis.document, window:globalThis.window, sessionStorage:globalThis.sessionStorage, setTimeout:globalThis.setTimeout, clearTimeout:globalThis.clearTimeout };
  try {
    globalThis.document = {
      hidden: false,
      querySelector: selector => selector === '#prospectus-dialog' ? dialog : dialog.open ? dialog : null,
      querySelectorAll: () => [trigger],
    };
    globalThis.window = { location: { search: '' } };
    globalThis.sessionStorage = { getItem: key => storage.get(key), setItem: (key,value) => storage.set(key,value) };
    globalThis.setTimeout = (callback, ms) => { assert.equal(ms, 4500); timer = callback; return 1; };
    globalThis.clearTimeout = () => {};
    const dispose = initializeProspectus();
    assert.equal(dialog.open, false);
    timer();
    assert.equal(dialog.open, true);
    dismiss.dispatchEvent(new Event('click'));
    assert.equal(dialog.open, false);
    trigger.dispatchEvent(new Event('click'));
    assert.equal(dialog.open, true);
    dispose();
    timer = undefined;
    const disposeAgain = initializeProspectus();
    assert.equal(timer, undefined);
    assert.equal(dialog.open, false);
    disposeAgain();
  } finally { Object.assign(globalThis, before); }
});

test('admissions requires consent and funding and sends a single internal notice per request', async () => {
  const {submitEnquiry} = await import('../worker/enquiries.js');
  const {env,ctx,pending,internal,learners} = setup();
  env.ENQUIRY_RATE_LIMIT = env.PROSPECTUS_RATE_LIMIT;
  const id = crypto.randomUUID();
  const fields = [['Name',lead.name],['Email',lead.email],['Phone',lead.phone],['Location','Durban'],['Interest','Academy training'],['Course level','Beginner'],['Preferred intake','January 2027']];
  const post = () => submitEnquiry(new Request(origin+'/api/enquiries',{
    method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},
    body:JSON.stringify({id,source:'academy',fields})
  }),env,ctx);
  assert.equal((await post()).status,400);
  fields.push(['Funding plan','Self-funded']);
  assert.equal((await post()).status,400);
  fields.push(['Admissions consent','Yes']);
  assert.equal((await post()).status,202);
  await Promise.all(pending);
  assert.equal((await post()).status,202);
  await Promise.all(pending);
  assert.equal(internal.length,1);
  assert.equal(internal[0].to,'enquiries@jrsdevicecare.co.za');
  assert.equal(learners.length,0);
  assert.match(internal[0].text,/Self-funded/);
});
