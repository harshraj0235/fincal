#!/usr/bin/env node
// MoneyCal growth cycle — run every 2 hours by .github/workflows/growth-cycle.yml.
//
//   node growth/cycle.mjs             # full cycle (requires MONEYCAL_AUTOMATION_ENABLED=true)
//   node growth/cycle.mjs --dry-run   # discover + score + audit, print summary, write nothing, no Claude calls
//
// Discovers up to N opportunities, scores them, researches the best few, drafts at most a couple,
// fact-checks and quality-gates them. It NEVER publishes: publishing is publish.mjs, after editor approval.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GROWTH_DIR, REPO_ROOT, repoPath, loadConfig, readJSON, writeJSON, stableId, slugify, acquireLock, createLogger, hostOf } from './lib/util.mjs';
import { fetchFeeds } from './lib/feeds.mjs';
import { gscConfigured, getAccessToken, querySearchAnalytics, gscOpportunities } from './lib/gsc.mjs';
import { runRepoAudit, auditToCandidates, appRoutes, routeMatcher } from './lib/repoAudit.mjs';
import { scoreOpportunity, recommendAction } from './lib/score.mjs';
import { contentIndex, related } from './lib/inventory.mjs';
import { claudeConfigured, researchBrief, writeDraft as claudeDraft, factCheck } from './lib/claude.mjs';
import { runQualityGate } from './lib/quality.mjs';
import { writeDraft, listDrafts } from './lib/drafts.mjs';

const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry-run');
const DATA = path.join(GROWTH_DIR, 'data');
const STORE = path.join(DATA, 'opportunities.json');
const RUNS = path.join(DATA, 'runs.json');

export async function runCycle({ now = new Date(), dry = DRY, env = process.env } = {}) {
  const log = createLogger('cycle');
  const config = loadConfig();
  const runId = `${now.toISOString().replace(/[-:]/g, '').slice(0, 13)}-${stableId(now.toISOString()).slice(0, 4)}`;
  const today = now.toISOString().slice(0, 10);
  const summary = { run_id: runId, started_at: now.toISOString(), dry_run: dry, status: 'ok', opportunities_found: 0, new_opportunities: 0, researched: 0, rejected: 0, drafts_created: 0, drafts_passing_gate: 0, proposals: 0, errors: [], integrations: {} };

  if (!dry && env.MONEYCAL_AUTOMATION_ENABLED !== 'true') {
    log.warn('Kill switch: MONEYCAL_AUTOMATION_ENABLED is not "true". Exiting without changes.');
    return { ...summary, status: 'disabled' };
  }

  const lock = dry ? { acquired: true, release() {} } : acquireLock(path.join(DATA, '.cycle.lock'));
  if (!lock.acquired) {
    log.warn(`Another cycle holds the lock (${JSON.stringify(lock.holder)}). Exiting.`);
    return { ...summary, status: 'locked' };
  }

  try {
    const store = readJSON(STORE, { version: 1, items: {} });
    const routes = appRoutes();
    const routeExists = routeMatcher([...routes, '/guides/[slug]/']);
    const pages = contentIndex();
    const existingTitles = pages.map((p) => p.title);

    // 1. Technical / tool audit of the repository (read-only).
    const audit = runRepoAudit({ now });
    log.info(`audit: ${audit.routes} routes, ${audit.canonical.total} canonical issues, ${audit.staleTax.files.length} stale-tax-year files, ${audit.coverage?.unmatched ?? 'n/a'} unmatched live URLs`);
    if (!dry) {
      writeJSON(path.join(DATA, 'audit-latest.json'), audit);
      writeToolInventory(audit.tools.rows, audit.staleTax.files);
    }

    // 2. Discovery.
    const candidates = [];
    const feeds = await fetchFeeds(config.sources, { maxAgeDays: config.schedule.feed_max_age_days, now, log });
    summary.integrations.feeds = { items: feeds.items.length, errors: feeds.errors.length };
    for (const e of feeds.errors) summary.errors.push(`feed ${e.source}: ${e.error}`);
    const include = new RegExp(`\\b(${config.topic_filter.include})`, 'i');
    const exclude = new RegExp(`\\b(${config.topic_filter.exclude})`, 'i');
    for (const it of feeds.items) {
      if (!include.test(it.title) || exclude.test(it.title)) continue;
      candidates.push({ kind: 'news', topic: it.title, link: it.link, published_at: it.published_at, source_name: it.source_name, source_hosts: [it.source_host], evidence: [`${it.source_name}: ${it.link}`] });
    }

    if (gscConfigured(env)) {
      try {
        const token = await getAccessToken(env);
        const sa = await querySearchAnalytics(token, env.GSC_PROPERTY, { now });
        // Raw Search Console data stays out of git (the repository is public): growth/data/private/ is gitignored
        // and uploaded as a short-lived workflow artifact instead.
        if (!dry) writeJSON(path.join(DATA, 'private', 'gsc', `${today}.json`), { property: env.GSC_PROPERTY, ...sa });
        const opps = gscOpportunities(sa.rows).slice(0, 25);
        summary.integrations.gsc = { rows: sa.rows.length, opportunities: opps.length, window: `${sa.startDate}..${sa.endDate}` };
        for (const o of opps) candidates.push({ kind: 'gsc', topic: o.query, gsc: o, target_url: o.page, source_hosts: [hostOf(o.page)], evidence: [`GSC ${o.signal}: ${o.impressions} impressions, pos ${o.position}, CTR ${(o.ctr * 100).toFixed(1)}% on ${o.page}`], urgency: 8 });
      } catch (err) {
        summary.errors.push(`gsc: ${err.message}`);
        log.error(`GSC failed: ${err.message}`);
      }
    } else {
      summary.integrations.gsc = 'not configured';
    }
    for (const c of auditToCandidates(audit)) candidates.push(c);
    summary.opportunities_found = candidates.length;

    // 3. Score, dedupe, persist.
    const seenThisRun = [];
    for (const c of candidates) {
      const id = stableId(c.kind, c.link || c.topic);
      const scored = scoreOpportunity(c, { config, existingTitles, now });
      const prev = store.items[id];
      const rec = {
        ...(prev || { id, status: 'new', first_seen: now.toISOString() }),
        kind: c.kind, topic: c.topic, link: c.link ?? null, source_name: c.source_name ?? null, published_at: c.published_at ?? null,
        target_url: c.target_url ?? prev?.target_url ?? null, evidence: c.evidence, gsc: c.gsc ?? null, risk: c.risk ?? (c.kind === 'news' ? 'high (YMYL)' : 'medium'),
        approval: c.approval ?? 'editor approval before publishing',
        score: scored.score, score_parts: scored.parts, unknowns: scored.unknowns, confidence: scored.confidence, overlap: scored.overlap,
        recommended_action: recommendAction(c, scored), last_seen: now.toISOString(),
      };
      if (rec.gsc && !config.privacy?.commit_gsc_metrics) {
        // Keep the decision signal, drop the private metrics from the committed store.
        rec.gsc = { signal: rec.gsc.signal, page: rec.gsc.page, query: rec.gsc.query };
        rec.evidence = [`GSC ${rec.gsc.signal} on ${rec.gsc.page} (metrics withheld from git; see the run artifact)`];
      }
      if (!prev) summary.new_opportunities++;
      store.items[id] = rec;
      seenThisRun.push(rec);
    }
    const top = seenThisRun.sort((a, b) => b.score - a.score).slice(0, config.schedule.max_opportunities_per_run);
    summary.top = top.map((o) => ({ id: o.id, kind: o.kind, score: o.score, topic: o.topic, action: o.recommended_action, status: o.status }));
    summary.proposals = top.filter((o) => o.recommended_action.startsWith('propose')).length;

    // 4. Research + draft (Claude). Only content kinds, only new items, only above threshold.
    const researchable = top.filter((o) => (o.kind === 'news' || o.kind === 'gsc') && o.status === 'new' && o.score >= config.quality.min_score_to_research)
      .slice(0, config.schedule.max_research_per_run);
    if (!claudeConfigured(env)) {
      summary.integrations.claude = 'not configured (research/drafting skipped)';
    } else if (dry) {
      summary.integrations.claude = `dry run: would research ${researchable.length}`;
    } else {
      summary.integrations.claude = 'configured';
      let draftsLeft = config.schedule.max_drafts_per_run;
      const existingDraftSlugs = new Set(listDrafts().map((d) => d.meta.slug));
      for (const opp of researchable) {
        try {
          opp.status = 'researching';
          const rel = related(pages, `${opp.topic} ${opp.gsc?.query ?? ''}`, { limit: 8 });
          const { brief } = await researchBrief(opp, { config, today, existingPages: rel });
          summary.researched++;
          const briefFile = path.join(DATA, 'briefs', `${opp.id}.json`);
          writeJSON(briefFile, { opportunity_id: opp.id, created_at: now.toISOString(), brief });
          opp.brief_file = path.relative(REPO_ROOT, briefFile);
          if (brief.decision !== 'proceed' || brief.recommended_action === 'none') {
            opp.status = 'rejected';
            opp.notes = brief.reject_reason || 'rejected by research';
            summary.rejected++;
            continue;
          }
          opp.status = 'briefed';
          if (draftsLeft <= 0) continue;

          const linkTargets = related(pages, `${brief.primary_keyword} ${opp.topic}`, { limit: 12, min: 0.05 }).map(({ title, path: p }) => ({ title, path: p }));
          const { draft, model } = await claudeDraft(opp, brief, { config, today, linkTargets });
          let slug = slugify(draft.slug || draft.title);
          if (existingDraftSlugs.has(slug)) slug = `${slug}-${opp.id.slice(0, 4)}`;
          const retrievedAt = now.toISOString();
          const meta = {
            slug, title: draft.title, meta_description: draft.meta_description, summary_answer: draft.summary_answer,
            kind: brief.recommended_action === 'update-existing' ? 'update' : opp.kind === 'news' ? 'news-explainer' : 'evergreen',
            update_target: brief.existing_path ?? opp.target_url ?? null,
            primary_keyword: draft.primary_keyword || brief.primary_keyword, long_tail_variants: brief.long_tail_variants || [],
            as_of: draft.as_of, opportunity_id: opp.id, score: opp.score,
            sources: (draft.sources || []).map((s) => ({ ...s, retrieved_at: s.retrieved_at || retrievedAt })),
            fact_ledger: draft.fact_ledger || [], internal_links: draft.internal_links || [],
            generated_by: { model, run_id: runId, generated_at: retrievedAt },
            author: null,
            approval: { approved: false, approved_by: null, approved_at: null, notes: 'Editor: verify facts against sources, then set approved=true and approved_by to your name (must be listed in growth/config.json editors).' },
          };
          const { review } = await factCheck(meta, draft.body_markdown, { config, today });
          meta.review = { verdict: review.verdict, issues: review.issues || [], checked_sources: review.checked_sources || [], at: new Date().toISOString() };
          const gate = runQualityGate({ meta, body: draft.body_markdown }, { config, existingTitles, routeExists, now });
          meta.quality = gate;
          meta.status = gate.passed ? 'awaiting-approval' : 'needs-fixes';
          const file = writeDraft(meta, draft.body_markdown);
          existingDraftSlugs.add(slug);
          opp.status = meta.status;
          opp.draft_file = path.relative(REPO_ROOT, file);
          summary.drafts_created++;
          if (gate.passed) summary.drafts_passing_gate++;
          draftsLeft--;
          log.info(`draft ${slug}: gate ${gate.passed ? 'PASSED' : 'failed: ' + gate.checks.filter((c) => !c.ok).map((c) => c.id).join(',')}`);
        } catch (err) {
          opp.status = 'error';
          opp.notes = String(err.message || err);
          summary.errors.push(`research ${opp.id}: ${err.message || err}`);
          log.error(`research/draft failed for ${opp.id}: ${err.message || err}`);
        }
      }
    }

    // 5. Persist + report.
    summary.finished_at = new Date().toISOString();
    if (summary.errors.length) summary.status = 'ok-with-errors';
    if (!dry) {
      pruneStore(store, now);
      writeJSON(STORE, store);
      const runs = readJSON(RUNS, []);
      runs.unshift({ ...summary, top: undefined });
      writeJSON(RUNS, runs.slice(0, 300));
      appendRunReport(summary, audit, today);
      writeOpportunityLog(store);
    }
    return summary;
  } finally {
    lock.release();
  }
}

/** Keep the store bounded: drop stale, never-actioned items after 45 days. */
function pruneStore(store, now) {
  for (const [id, it] of Object.entries(store.items)) {
    const age = (now - new Date(it.last_seen)) / 86400000;
    if (age > 45 && ['new', 'rejected', 'error'].includes(it.status)) delete store.items[id];
  }
}

const csv = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

function writeToolInventory(rows, staleFiles) {
  const staleSet = staleFiles.map((f) => f.file.toLowerCase());
  const lines = ['id,name,url,last_updated,has_methodology,name_year,stale_tax_year_flag'];
  for (const r of rows) {
    const key = r.id.replace(/-/g, '');
    const flag = staleSet.some((f) => f.replace(/[-_/]/g, '').includes(key)) ? 'review' : '';
    lines.push([r.id, r.name, r.url, r.lastUpdated, r.hasMethodology, r.nameYear, flag].map(csv).join(','));
  }
  fs.mkdirSync(repoPath('docs', 'growth'), { recursive: true });
  fs.writeFileSync(repoPath('docs', 'growth', 'tool-inventory.csv'), lines.join('\n') + '\n');
}

function writeOpportunityLog(store) {
  const items = Object.values(store.items).sort((a, b) => b.score - a.score);
  const lines = ['id,kind,status,score,confidence,unknowns,topic,recommended_action,risk,first_seen,last_seen,link_or_target,draft_file'];
  for (const o of items) lines.push([o.id, o.kind, o.status, o.score, o.confidence, (o.unknowns || []).join('|'), o.topic, o.recommended_action, o.risk, o.first_seen, o.last_seen, o.link || o.target_url || '', o.draft_file || ''].map(csv).join(','));
  fs.writeFileSync(repoPath('docs', 'growth', 'keyword-opportunity-log.csv'), lines.join('\n') + '\n');
}

function appendRunReport(s, audit, today) {
  const file = repoPath('reports', 'runs', `${today}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const head = fs.existsSync(file) ? '' : `# Growth cycle runs — ${today}\n\nGenerated by growth/cycle.mjs. Nothing here is published until an editor approves it.\n`;
  const top = (s.top || []).map((o, i) => `| ${i + 1} | ${o.score} | ${o.kind} | ${o.topic.replace(/\|/g, '/').slice(0, 110)} | ${o.action} | ${o.status} |`).join('\n');
  const body = `
## Run ${s.run_id} (${s.started_at})

- Status: **${s.status}** · opportunities seen ${s.opportunities_found} (new ${s.new_opportunities}) · researched ${s.researched} · rejected ${s.rejected} · drafts ${s.drafts_created} (passing gate ${s.drafts_passing_gate}) · technical/tool proposals ${s.proposals}
- Integrations: feeds ${JSON.stringify(s.integrations.feeds)} · GSC ${JSON.stringify(s.integrations.gsc)} · Claude ${JSON.stringify(s.integrations.claude)}
- Audit snapshot: ${audit.canonical.total} canonical-slash issues · ${audit.sitemap.length} sitemap issues · ${audit.staleTax.files.length} stale tax-year files · ${audit.coverage ? `${audit.coverage.unmatched}/${audit.coverage.total}` : 'n/a'} previously-live URLs without a route
${s.errors.length ? `- Errors:\n${s.errors.map((e) => `  - ${e}`).join('\n')}` : '- Errors: none'}

| # | Score | Kind | Opportunity | Action | Status |
|---|---|---|---|---|---|
${top || '| – | – | – | none | – | – |'}
`;
  fs.appendFileSync(file, head + body);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCycle().then((s) => {
    console.log(JSON.stringify({ ...s, top: (s.top || []).slice(0, 10) }, null, 2));
    if (s.status === 'error') process.exitCode = 1;
  }).catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
