#!/usr/bin/env node
// Production acceptance check for Cloudflare's native Search for Agents.
// Usage: node scripts/verify-ai-search.mjs [https://jrsdevicecare.co.za]
// This intentionally fails until the zone feature is enabled and indexed.
import assert from 'node:assert/strict';

const origin = new URL(process.argv[2] || 'https://jrsdevicecare.co.za').origin;
const endpoint = new URL('/.well-known/search', origin);
const queries = [
  ['phone screen and battery repair in Durban', '/repairs'],
  ['phone repair guide prices', '/pricing'],
  ['device repair academy beginner technician course', '/academy'],
  ['corporate device fleet repair and servicing', '/corporate'],
  ['CCTV camera installation for homes and businesses', '/cctv'],
  ['phone repair franchise opportunities', '/franchise'],
  ['pre-owned second-hand devices and online shop', '/shop'],
  ['contact JRs Device Care in Newlands West', '/contact'],
];

async function get(url, accept) {
  const response = await fetch(url, {
    headers: { Accept: accept },
    signal: AbortSignal.timeout(20_000),
    redirect: 'error',
  });
  assert.ok(response.ok, `${url}: HTTP ${response.status}`);
  return { type: response.headers.get('content-type') || '', body: await response.text() };
}

const failures = [];
async function check(label, fn) {
  try { await fn(); console.log('PASS', label); }
  catch (error) { failures.push(label); console.error('FAIL', label, error.message); }
}

await check('HTML discovery metadata', async () => {
  const result = await get(origin + '/', 'text/html');
  assert.match(result.type, /text\/html/i);
  for (const name of ['agent:endpoint', 'agent:method', 'agent:instructions', 'agent:documentation']) {
    assert.ok(result.body.includes(name), `Missing ${name}`);
  }
  assert.ok(result.body.includes(endpoint.href), 'Missing canonical search endpoint');
});

await check('canonical sitemap', async () => {
  const result = await get(origin + '/sitemap.xml', 'application/xml,text/xml');
  for (const [, path] of queries) {
    assert.ok(result.body.includes(origin + path + '/'), `Missing canonical route: ${path}`);
  }
});

for (const [query, path] of queries) {
  await check(query, async () => {
    const url = new URL(endpoint);
    url.searchParams.set('q', query);
    const result = await get(url, 'text/markdown,text/plain;q=0.9');
    assert.match(result.type, /text\/(markdown|plain)/i, 'Expected Markdown or plain text, not an SPA fallback');
    assert.doesNotMatch(result.body, /^\s*(?:<!doctype html|<html)/i);
    assert.ok(result.body.trim().length > 40, 'Empty or unexpectedly short search response');
    assert.ok(result.body.includes(origin + path), `Expected a reference to ${path}`);
    assert.ok(!result.body.includes(origin + '/api/'), 'Unexpected API route in search results');
  });
}

if (failures.length) {
  console.error(`\n${failures.length} checks failed. Confirm feature activation, indexing, crawl rules and result relevance.`);
  process.exitCode = 1;
} else {
  console.log('\nAll AI Search production acceptance checks passed.');
}
