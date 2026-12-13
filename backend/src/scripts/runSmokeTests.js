import 'dotenv/config';
import assert from 'node:assert/strict';
import app from '../app.js';

async function runSmokeTests() {
  const externalBase = (process.env.API_BASE_URL || '').trim().replace(/\/$/, '');
  const server = externalBase ? null : app.listen(0);
  const base = externalBase || `http://127.0.0.1:${server.address().port}`;

  console.log(`=== ClubHub Production Smoke Tests (${externalBase ? 'Remote URL' : 'Local Build'}: ${base}) ===\n`);

  try {
    // 1. Root service banner
    const rRoot = await fetch(`${base}/`);
    const dRoot = await rRoot.json();
    assert.equal(rRoot.status, 200);
    assert.equal(dRoot.service, 'ClubHub API');
    console.log('  [PASS] 1. GET / -> 200 ClubHub API running');

    // 2. Supabase EU health check
    const rHealth = await fetch(`${base}/api/health`);
    const dHealth = await rHealth.json();
    assert.equal(rHealth.status, 200);
    assert.equal(dHealth.status, 'ok');
    assert.equal(dHealth.database?.connected, true);
    assert.ok(String(dHealth.database?.region || '').startsWith('eu-'));
    console.log(`  [PASS] 2. GET /api/health -> 200 Supabase connected (${dHealth.database.region})`);

    // 3. KVKK notice endpoint
    const rKvkk = await fetch(`${base}/api/auth/kvkk-notice`);
    const dKvkk = await rKvkk.json();
    assert.equal(rKvkk.status, 200);
    assert.ok(String(dKvkk.hostingRegion || '').includes('eu-'));
    console.log('  [PASS] 3. GET /api/auth/kvkk-notice -> 200 KVKK EU notice active');

    // 4. Auth guard active on protected modules
    const rClubs = await fetch(`${base}/api/clubs`);
    assert.equal(rClubs.status, 401);
    console.log('  [PASS] 4. GET /api/clubs (no token) -> 401 Auth guard enforced');

    // 5. Protected reports/CSV guard active
    const rCsv = await fetch(`${base}/api/reports/members/csv`);
    assert.equal(rCsv.status, 401);
    console.log('  [PASS] 5. GET /api/reports/members/csv (no token) -> 401 CSV guard enforced');

    console.log('\nALL 5/5 PRODUCTION SMOKE TESTS PASSED.');
  } finally {
    if (server) server.close();
  }
}

runSmokeTests().catch((err) => {
  console.error('Production Smoke Tests FAILED:', err);
  process.exit(1);
});
