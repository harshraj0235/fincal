#!/usr/bin/env node
// Publish approved drafts to /guides/<slug>/.
//
//   node growth/publish.mjs --approved                        # publish every draft whose front matter is approved
//   node growth/publish.mjs --slug <slug> --approved-by "Name" # record approval for one draft, then publish it
//   node growth/publish.mjs --check                           # report what would publish; change nothing
//
// A draft is published only if (a) the deterministic quality gate passes today, including a passing
// fact-check review, and (b) approval.approved_by is a real editor listed in growth/config.json.
// Drafts of kind "update" are never auto-applied: they target existing hand-built pages.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { GROWTH_DIR, repoPath, loadConfig, readJSON, writeJSON } from './lib/util.mjs';
import { listDrafts, serializeDraft } from './lib/drafts.mjs';
import { runQualityGate, canPublish } from './lib/quality.mjs';
import { appRoutes, routeMatcher } from './lib/repoAudit.mjs';
import { contentIndex } from './lib/inventory.mjs';

export const PUBLISHED_FILE = repoPath('src', 'data', 'guides', 'published.json');

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--approved' || a === '--check') out[a.slice(2)] = true;
    else if (a === '--slug') out.slug = argv[++i];
    else if (a === '--approved-by') out.approvedBy = argv[++i];
  }
  return out;
}

export function publishDrafts({ slug, approvedBy, check = false, now = new Date(), draftsDir, publishedFile = PUBLISHED_FILE, storeFile = path.join(GROWTH_DIR, 'data', 'opportunities.json'), logFile = repoPath('reports', 'publish-log.md'), config = loadConfig() } = {}) {
  const drafts = listDrafts(draftsDir);
  const published = readJSON(publishedFile, []);
  const routeExists = routeMatcher([...appRoutes(), '/guides/[slug]/']);
  const existingTitles = contentIndex().filter((p) => p.type !== 'guide').map((p) => p.title);
  const results = [];

  let targets = drafts;
  if (slug) {
    targets = drafts.filter((d) => d.meta.slug === slug);
    if (!targets.length) return [{ slug, ok: false, reasons: ['no such draft'] }];
    if (approvedBy) {
      for (const d of targets) d.meta.approval = { ...(d.meta.approval || {}), approved: true, approved_by: approvedBy, approved_at: now.toISOString() };
    }
  } else {
    targets = drafts.filter((d) => d.meta.approval?.approved || config.publishing?.auto_publish_without_review?.enabled);
  }

  for (const d of targets) {
    const gate = runQualityGate(d, { config, existingTitles: existingTitles.filter((t) => t !== d.meta.title), routeExists, now });
    const verdict = canPublish(d, gate, config);
    if (d.meta.kind === 'update') {
      verdict.ok = false;
      verdict.reasons.push(`kind "update" targets ${d.meta.update_target || 'an existing page'}: merge the approved text into that page by hand`);
    }
    const entry = { slug: d.meta.slug, ok: verdict.ok, reasons: verdict.reasons, via: verdict.via };
    results.push(entry);
    if (!verdict.ok || check) {
      if (!check && slug && approvedBy) {
        // Persist the recorded approval even if the gate blocks publishing, so the editor sees why.
        d.meta.quality = gate;
        fs.writeFileSync(d.file, serializeDraft(d.meta, d.body));
      }
      continue;
    }

    const prev = published.find((p) => p.slug === d.meta.slug);
    const record = {
      slug: d.meta.slug,
      title: d.meta.title,
      meta_description: d.meta.meta_description,
      summary_answer: d.meta.summary_answer,
      kind: d.meta.kind,
      primary_keyword: d.meta.primary_keyword,
      as_of: d.meta.as_of,
      sources: d.meta.sources.map(({ url, publisher, title, published_at, retrieved_at }) => ({ url, publisher, title, published_at: published_at ?? null, retrieved_at })),
      body_markdown: d.body,
      image: d.meta.image ?? null,
      image_alt: d.meta.image_alt ?? null,
      og_title: d.meta.og_title ?? null,
      language: d.meta.language ?? null,
      faqs: d.meta.faqs ?? [],
      related: d.meta.related ?? [],
      reviewed_by: d.meta.approval?.approved_by ?? null,
      approved_at: d.meta.approval?.approved_at ?? now.toISOString(),
      published_at: prev?.published_at ?? now.toISOString(),
      updated_at: now.toISOString(),
      fact_check: { verdict: d.meta.review?.verdict, at: d.meta.review?.at },
      generated_by: d.meta.generated_by ?? null,
    };
    const idx = published.findIndex((p) => p.slug === record.slug);
    if (idx >= 0) published[idx] = record; else published.push(record);
    fs.rmSync(d.file);
    markOpportunity(storeFile, d.meta.opportunity_id, `/guides/${record.slug}/`);
    appendPublishLog(logFile, record, verdict.via);
  }

  if (!check && results.some((r) => r.ok)) {
    published.sort((a, b) => b.published_at.localeCompare(a.published_at));
    writeJSON(publishedFile, published);
  }
  return results;
}

function markOpportunity(file, id, url) {
  if (!id) return;
  const store = readJSON(file, null);
  if (!store?.items?.[id]) return;
  store.items[id].status = 'published';
  store.items[id].published_url = url;
  writeJSON(file, store);
}

function appendPublishLog(file, rec, via) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const head = fs.existsSync(file) ? '' : '# Publish log\n\n| Published (UTC) | URL | Reviewed by | Via | Fact-check |\n|---|---|---|---|---|\n';
  fs.appendFileSync(file, `${head}| ${rec.updated_at} | /guides/${rec.slug}/ | ${rec.reviewed_by ?? '—'} | ${via} | ${rec.fact_check.verdict ?? '—'} |\n`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.approved && !opts.slug && !opts.check) {
    console.error('Usage: publish.mjs --approved | --check | --slug <slug> [--approved-by "Name"]');
    process.exit(2);
  }
  const results = publishDrafts(opts);
  console.log(JSON.stringify(results, null, 2));
  const anyPublished = results.some((r) => r.ok);
  console.log(anyPublished ? `Published ${results.filter((r) => r.ok).length} guide(s).` : 'Nothing published.');
  if (opts.slug && !anyPublished && !opts.check) process.exitCode = 1;
}
