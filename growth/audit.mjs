#!/usr/bin/env node
// Read-only repository audit. Prints a summary; with --write saves growth/data/audit-latest.json.
import path from 'node:path';
import { GROWTH_DIR, writeJSON } from './lib/util.mjs';
import { runRepoAudit, auditToCandidates } from './lib/repoAudit.mjs';

const audit = runRepoAudit();
if (process.argv.includes('--write')) writeJSON(path.join(GROWTH_DIR, 'data', 'audit-latest.json'), audit);
console.log(JSON.stringify({
  routes: audit.routes,
  live_url_coverage: audit.coverage && { total: audit.coverage.total, unmatched: audit.coverage.unmatched, by_prefix: audit.coverage.byPrefix.slice(0, 10) },
  canonical_missing_trailing_slash: { total: audit.canonical.total, files: audit.canonical.files.length },
  sitemap: audit.sitemap.map((s) => `${s.severity}: ${s.detail}`),
  stale_tax_year_files: audit.staleTax.files,
  discover: { total: audit.discover.total, off_topic: audit.discover.offTopic.length, clickbait_titles: audit.discover.clickbait.map((c) => c.title) },
  unverified_credential_claims: audit.credentials,
  tools: { inventory: audit.tools.rows.length, components: audit.tools.componentCount, stale_named: audit.tools.staleNamed.map((t) => t.name) },
  proposals: auditToCandidates(audit).map((c) => c.topic),
}, null, 2));
