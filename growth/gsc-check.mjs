#!/usr/bin/env node
// Read-only Google Search Console connectivity check (see docs/growth/gsc-setup.md).
// Lists accessible properties and runs a 7-day Search Analytics query. Never prints tokens.
import { gscConfigured, getAccessToken, listSites, querySearchAnalytics } from './lib/gsc.mjs';

if (!gscConfigured()) {
  console.error('Missing GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET / GOOGLE_OAUTH_REFRESH_TOKEN / GSC_PROPERTY.');
  process.exit(2);
}
try {
  const token = await getAccessToken();
  const sites = await listSites(token);
  console.log('Accessible properties:');
  for (const s of sites) console.log(`  ${s.siteUrl}  (${s.permissionLevel})`);
  if (!sites.some((s) => s.siteUrl === process.env.GSC_PROPERTY)) {
    console.error(`GSC_PROPERTY "${process.env.GSC_PROPERTY}" is not in the list above. Use the exact identifier, e.g. sc-domain:moneycal.in`);
    process.exit(1);
  }
  const sa = await querySearchAnalytics(token, process.env.GSC_PROPERTY, { days: 7, dimensions: ['query'], rowLimit: 10 });
  console.log(`Top queries ${sa.startDate}..${sa.endDate} (India):`);
  for (const r of sa.rows) console.log(`  ${r.keys[0]} — ${r.clicks} clicks, ${r.impressions} impr, pos ${r.position.toFixed(1)}`);
  console.log('GSC connectivity OK.');
} catch (err) {
  console.error(`GSC check failed: ${err.message}`);
  process.exit(1);
}
