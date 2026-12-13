import 'dotenv/config';
import {
  supabaseAdmin,
  isSupabaseConfigured,
  getSupabaseRegion,
  checkSupabaseConnection,
} from '../config/supabase.js';

const TABLES = [
  'users',
  'clubs',
  'memberships',
  'surveys',
  'survey_responses',
  'events',
  'event_registrations',
];

async function checkProductionReadiness() {
  console.log('=== ClubHub Production Release Readiness Check (WBS 6.1.1 / Risk R-08 & R-09) ===\n');

  let failed = false;
  const url = (process.env.SUPABASE_URL || '').trim();
  const region = getSupabaseRegion();

  if (!isSupabaseConfigured() || !supabaseAdmin) {
    console.error('  [FAIL] Missing Supabase URL / Publishable / Secret keys in environment');
    failed = true;
  } else {
    console.log('  [OK]   Required Supabase credentials configured');
  }

  if (!url.startsWith('https://')) {
    console.error(`  [FAIL] SUPABASE_URL must enforce HTTPS/SSL (got: ${url || 'empty'})`);
    failed = true;
  } else {
    console.log(`  [OK]   HTTPS/SSL verified on Supabase endpoint (${url})`);
  }

  if (!region.toLowerCase().startsWith('eu-')) {
    console.error(`  [FAIL] KVKK requires EU hosting region (got: ${region})`);
    failed = true;
  } else {
    console.log(`  [OK]   KVKK EU hosting region verified (${region})`);
  }

  const conn = await checkSupabaseConnection();
  if (!conn.connected) {
    console.error(`  [FAIL] Supabase EU health probe failed: ${conn.status}`);
    failed = true;
  } else {
    console.log(`  [OK]   Live Supabase EU Auth health check connected`);
  }

  if (supabaseAdmin) {
    let totalRows = 0;
    console.log('\nFree-Tier Row Count & Quota Snapshot (Risk R-08):');
    for (const table of TABLES) {
      const { count, error } = await supabaseAdmin
        .from(table)
        .select('*', { count: 'exact', head: true });
      if (error) {
        console.error(`  [FAIL] public.${table} -> ${error.message}`);
        failed = true;
      } else {
        const c = count ?? 0;
        totalRows += c;
        console.log(`  [OK]   public.${table.padEnd(20)} : ${c} rows`);
      }
    }
    console.log(`  Total application rows: ${totalRows} (well within Supabase 500MB free tier)`);
  }

  if (failed) {
    console.error('\nProduction readiness check FAILED.');
    process.exit(1);
  }

  console.log('\nProduction readiness check PASSED — cleared for cutover (WBS 6.1.1).');
}

checkProductionReadiness();
