// Enable Cloudflare's native zone-level Search for Agents.
// Run locally with CLOUDFLARE_API_TOKEN and CLOUDFLARE_ZONE_ID set.
// Requires Zone Settings: Edit for jrsdevicecare.co.za. Never commit the token.
// Usage: node scripts/enable-ai-search.mjs --apply
// Without --apply this only reads the existing setting.
import assert from 'node:assert/strict';

const token = process.env.CLOUDFLARE_API_TOKEN;
const zone = process.env.CLOUDFLARE_ZONE_ID;
assert.ok(token, 'Set CLOUDFLARE_API_TOKEN in your environment');
assert.match(zone || '', /^[a-f0-9]{32}$/i, 'Set CLOUDFLARE_ZONE_ID');
const base = 'https://api.cloudflare.com/client/v4/zones/' + zone;
async function call(path, options = {}) {
  const response = await fetch(base + path, {
    ...options,
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(20_000),
  });
  const body = await response.json();
  if (!response.ok || !body.success) {
    throw new Error('Cloudflare API HTTP ' + response.status + ': ' + JSON.stringify(body.errors || []));
  }
  return body.result;
}
const domain = await call('');
assert.equal(domain.name, 'jrsdevicecare.co.za', 'Refusing to change an unrelated zone');
const path = '/settings/search_for_agents';
const current = await call(path);
console.log('Search for Agents:', current.value);
if (current.value === 'on') {
  console.log('Already enabled. No changes needed.');
} else if (!process.argv.includes('--apply')) {
  console.log('Read-only check. Use --apply after reviewing Cloudflare AI Search pricing.');
} else {
  assert.notEqual(current.editable, false, 'Zone setting is not editable');
  const updated = await call(path, { method: 'PATCH', body: JSON.stringify({ value: 'on' }) });
  assert.equal(updated.value, 'on');
  const verified = await call(path);
  assert.equal(verified.value, 'on', 'Setting did not persist');
  console.log('Enabled and verified zone setting. Indexing and public endpoint acceptance still need verification.');
}
