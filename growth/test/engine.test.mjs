import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { indianFinancialYear, slugify, acquireLock, redact, similarity } from '../lib/util.mjs';
import { parseFeed } from '../lib/feeds.mjs';
import { gscOpportunities } from '../lib/gsc.mjs';
import { scoreOpportunity, recommendAction } from '../lib/score.mjs';
import { runQualityGate, canPublish } from '../lib/quality.mjs';
import { serializeDraft, parseDraft, writeDraft } from '../lib/drafts.mjs';
import { routeMatcher, liveUrlCoverage } from '../lib/repoAudit.mjs';
import { extractJson } from '../lib/claude.mjs';
import { publishDrafts } from '../publish.mjs';

const config = JSON.parse(fs.readFileSync(new URL('../config.json', import.meta.url), 'utf8'));
const NOW = new Date('2026-12-06T06:00:00Z');

test('Indian financial year boundaries', () => {
  assert.equal(indianFinancialYear(new Date('2026-03-31T10:00:00Z')).label, 'FY 2025-26');
  assert.equal(indianFinancialYear(new Date('2026-04-01T10:00:00Z')).label, 'FY 2026-27');
  assert.equal(indianFinancialYear(new Date('2026-04-01T10:00:00Z')).assessmentYear, 'AY 2027-28');
});

test('slugify produces clean ASCII slugs', () => {
  assert.equal(slugify('RBI Repo Rate: What Changes for Your EMI?'), 'rbi-repo-rate-what-changes-for-your-emi');
  assert.equal(slugify('  --Hello & World--  '), 'hello-and-world');
});

test('lock prevents overlap and recovers from stale lock', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lock-'));
  const f = path.join(dir, '.lock');
  const a = acquireLock(f, { now: 1000 });
  assert.equal(a.acquired, true);
  assert.equal(acquireLock(f, { now: 2000 }).acquired, false);
  assert.equal(acquireLock(f, { now: 1000 + 91 * 60 * 1000 }).acquired, true, 'stale lock is replaced');
});

test('redact removes configured secrets', () => {
  process.env.ANTHROPIC_API_KEY = 'sk-ant-api03-SECRETSECRETSECRET';
  assert.ok(!redact('key=sk-ant-api03-SECRETSECRETSECRET').includes('SECRETSECRET'));
  delete process.env.ANTHROPIC_API_KEY;
});

test('RSS and Atom parsing', () => {
  const rss = `<rss><channel><item><title><![CDATA[RBI keeps repo rate unchanged]]></title><link>https://www.rbi.org.in/x</link><pubDate>Fri, 05 Dec 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
  const atom = `<feed><entry><title>SEBI circular &amp; FAQ</title><link href="https://www.sebi.gov.in/y"/><updated>2026-12-04T00:00:00Z</updated></entry></feed>`;
  assert.deepEqual(parseFeed(rss).map((i) => [i.title, i.link]), [['RBI keeps repo rate unchanged', 'https://www.rbi.org.in/x']]);
  assert.equal(parseFeed(atom)[0].title, 'SEBI circular & FAQ');
  assert.equal(parseFeed(atom)[0].link, 'https://www.sebi.gov.in/y');
});

test('GSC opportunities use observed rows only', () => {
  const rows = [
    { keys: ['ppf calculator', '/calculators/ppf-calculator/'], clicks: 40, impressions: 5000, ctr: 0.008, position: 7.2 },
    { keys: ['emi calculator', '/calculators/emi-calculator/'], clicks: 10, impressions: 4000, ctr: 0.0025, position: 2.1 },
    { keys: ['rare query', '/x/'], clicks: 0, impressions: 20, ctr: 0, position: 9 },
  ];
  const o = gscOpportunities(rows);
  assert.deepEqual(o.map((x) => x.signal), ['striking_distance', 'low_ctr']);
});

test('scoring never invents GSC data and flags unknowns', () => {
  const s = scoreOpportunity({ kind: 'news', topic: 'RBI repo rate decision and home loan EMI', source_hosts: ['rbi.org.in'], published_at: '2026-12-05T00:00:00Z' }, { config, now: NOW });
  assert.equal(s.parts.gsc, 0);
  assert.ok(s.unknowns.includes('gsc'));
  assert.equal(s.parts.source_quality, 20);
  assert.ok(s.score > 0 && s.score <= 100);
  const dup = scoreOpportunity({ kind: 'news', topic: 'EMI Calculator', source_hosts: ['rbi.org.in'] }, { config, existingTitles: ['EMI Calculator'], now: NOW });
  assert.equal(recommendAction({ kind: 'news' }, dup), 'update-existing-page');
});

function goodDraft(overrides = {}) {
  const para = 'Home loan borrowers on a floating rate linked to the repo rate see their lender reset the rate at the next reset date, and the change flows into either the EMI or the tenure depending on the lender policy. '.repeat(4);
  const body = `## What changed\n\nThe RBI kept the policy repo rate at 5.25% in its December 2026 review. ${para}\n\n## What it means for your EMI\n\nOn a ₹50,00,000 loan for 20 years, the EMI does not change because the rate is unchanged. ${para}\n\n## Check your numbers\n\nUse the [EMI calculator](/calculators/emi-calculator/) to test different rates. ${para}\n\n${para}\n\n## Sources\n\n- RBI press release\n\nThis is general information, not investment advice; consult a qualified adviser.`;
  const meta = {
    slug: 'rbi-repo-rate-december-2026-emi', title: 'RBI Repo Rate December 2026: What It Means for Your EMI', kind: 'news-explainer',
    meta_description: 'The RBI held the repo rate in December 2026. Here is what that means for floating-rate home loan EMIs, with a worked example and sources.',
    summary_answer: 'The RBI left the repo rate unchanged, so repo-linked loan EMIs stay the same until your next reset date.',
    as_of: '2026-12-05',
    sources: [
      { url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=1', publisher: 'Reserve Bank of India', title: 'Monetary Policy Statement', retrieved_at: '2026-12-05T10:00:00Z' },
      { url: 'https://www.pib.gov.in/x', publisher: 'PIB', title: 'Release', retrieved_at: '2026-12-05T10:00:00Z' },
    ],
    fact_ledger: [
      { claim: 'Repo rate', value: '5.25%', source_url: 'https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=1' },
      { claim: 'Example loan amount', value: '₹50,00,000', derivation: 'Illustrative principal chosen for the worked example' },
      { claim: 'Policy date', value: 'December 2026', source_url: 'https://www.pib.gov.in/x' },
    ],
    review: { verdict: 'pass', issues: [] },
    approval: { approved: false, approved_by: null },
    ...overrides,
  };
  return { meta, body };
}

const routeExists = routeMatcher(['/calculators/[id]/', '/guides/[slug]/']);

test('quality gate passes a well-sourced draft', () => {
  const gate = runQualityGate(goodDraft(), { config, routeExists, now: NOW });
  assert.equal(gate.passed, true, JSON.stringify(gate.checks.filter((c) => !c.ok)));
});

test('quality gate blocks hype, untraced figures, missing fact-check and broken links', () => {
  const d = goodDraft();
  d.body = d.body.replace('## Sources', 'This is a guaranteed returns multibagger. Rates may hit 9.75% soon. See [x](/no-such-page/).\n\n## Sources');
  d.meta.review = { verdict: 'fail', issues: [{ severity: 'major' }] };
  const gate = runQualityGate(d, { config, routeExists, now: NOW });
  const failed = gate.checks.filter((c) => !c.ok).map((c) => c.id);
  assert.equal(gate.passed, false);
  for (const id of ['no-hype-or-guarantees', 'figures-traced', 'fact-check-review', 'internal-links']) assert.ok(failed.includes(id), id);
});

test('quality gate requires an official source', () => {
  const d = goodDraft();
  d.meta.sources = d.meta.sources.map((s) => ({ ...s, url: s.url.replace(/rbi\.org\.in|pib\.gov\.in/, 'example-blog.com') }));
  d.meta.fact_ledger = d.meta.fact_ledger.map((f) => (f.source_url ? { ...f, source_url: f.source_url.replace(/rbi\.org\.in|pib\.gov\.in/, 'example-blog.com') } : f));
  const gate = runQualityGate(d, { config, routeExists, now: NOW });
  assert.ok(gate.checks.find((c) => c.id === 'sources-official').ok === false);
});

test('publishing requires a configured editor', () => {
  const d = goodDraft();
  const gate = runQualityGate(d, { config, routeExists, now: NOW });
  assert.equal(canPublish(d, gate, config).ok, false);
  d.meta.approval = { approved: true, approved_by: 'Random Bot' };
  assert.equal(canPublish(d, gate, config).ok, false);
  d.meta.approval = { approved: true, approved_by: config.editors[0] };
  assert.equal(canPublish(d, gate, config).ok, true);
});

test('draft front matter round-trips', () => {
  const { meta, body } = goodDraft();
  const parsed = parseDraft(serializeDraft(meta, body));
  assert.deepEqual(parsed.meta, meta);
  assert.equal(parsed.body, body.trim());
});

test('publish flow: unapproved stays a draft, approved becomes a guide', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-'));
  const draftsDir = path.join(dir, 'drafts');
  const publishedFile = path.join(dir, 'published.json');
  const opts = { draftsDir, publishedFile, storeFile: path.join(dir, 'store.json'), logFile: path.join(dir, 'log.md'), config, now: NOW };
  const { meta, body } = goodDraft();
  writeDraft(meta, body, draftsDir);

  assert.deepEqual(publishDrafts({ ...opts, approved: true }), []);
  assert.ok(!fs.existsSync(publishedFile));

  const bad = publishDrafts({ ...opts, slug: meta.slug, approvedBy: 'Someone Else' });
  assert.equal(bad[0].ok, false);

  const ok = publishDrafts({ ...opts, slug: meta.slug, approvedBy: config.editors[0] });
  assert.equal(ok[0].ok, true, JSON.stringify(ok));
  const published = JSON.parse(fs.readFileSync(publishedFile, 'utf8'));
  assert.equal(published[0].slug, meta.slug);
  assert.equal(published[0].reviewed_by, config.editors[0]);
  assert.ok(!fs.existsSync(path.join(draftsDir, `${meta.slug}.md`)), 'draft removed after publishing');
});

test('update drafts are never auto-applied', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-'));
  const opts = { draftsDir: path.join(dir, 'drafts'), publishedFile: path.join(dir, 'p.json'), storeFile: path.join(dir, 's.json'), logFile: path.join(dir, 'l.md'), config, now: NOW };
  const { meta, body } = goodDraft({ kind: 'update', update_target: '/calculators/emi-calculator/' });
  writeDraft(meta, body, opts.draftsDir);
  const r = publishDrafts({ ...opts, slug: meta.slug, approvedBy: config.editors[0] });
  assert.equal(r[0].ok, false);
});

test('route coverage matches dynamic segments', () => {
  const routes = ['/', '/news/[slug]/', '/tax-tools/[...slug]/', '/calculators/'];
  const cov = liveUrlCoverage(['/news/a/', '/news/banking/a/', '/tax-tools/x/y/', '/calculators', '/hi/news/'], routes);
  assert.equal(cov.unmatched, 2);
});

test('extractJson reads the last fenced block', () => {
  assert.deepEqual(extractJson('notes\n```json\n{"a":1}\n```\nmore\n```json\n{"b":2}\n```'), { b: 2 });
  assert.deepEqual(extractJson('prefix {"c":3} suffix'), { c: 3 });
});

test('similarity sanity', () => {
  assert.ok(similarity('PPF interest rate calculator', 'PPF Calculator interest rate') > 0.5);
  assert.ok(similarity('Gold rate today', 'Income tax slabs') === 0);
});
