#!/usr/bin/env node
// Finds tools served at more than one URL and reports, for each group, whether the pages render the same
// thing, which URLs Google has indexed (live-urls.json) and which URL to keep.
// Writes docs/growth/duplicate-tools.csv. Read-only apart from that file.
//
// Usage: node growth/duplicates.mjs [--json]
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(root, 'src/app');
const live = new Set(JSON.parse(readFileSync(join(root, 'live-urls.json'), 'utf8')).map((u) => (u.endsWith('/') ? u : `${u}/`)));
const calcIds = new Set([...readFileSync(join(root, 'src/data/calculatorData.ts'), 'utf8').matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));

function pages(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) pages(p, out);
    else if (name === 'page.tsx') out.push(p);
  }
  return out;
}

// What a route renders: the hash of its main imported component file (or of the page itself),
// with whitespace, comments and names that differ only by route stripped out.
function fingerprint(pageFile) {
  const src = readFileSync(pageFile, 'utf8');
  const imp = src.match(/import\s+\w+\s+from\s+['"](\.{1,2}\/[^'"]+|@\/[^'"]+)['"]/g) || [];
  let target = null;
  for (const line of imp) {
    const spec = line.match(/['"]([^'"]+)['"]/)[1];
    const base = spec.startsWith('@/') ? join(root, 'src', spec.slice(2)) : resolve(dirname(pageFile), spec);
    for (const ext of ['.tsx', '.ts', '/index.tsx']) if (existsSync(base + ext)) { target = base + ext; break; }
    if (target && /\/components\/(Header|Footer|BannerAd|AlsoRead)/.test(target)) target = null;
    if (target) break;
  }
  const body = readFileSync(target || pageFile, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/\s+/g, '');
  const tokens = new Set(body.match(/[A-Za-z_][A-Za-z0-9_]{2,}/g) || []);
  return { component: target ? target.replace(root + '/', '') : null, hash: createHash('sha1').update(body).digest('hex').slice(0, 10), tokens };
}

const routes = pages(app)
  .map((f) => ({ file: f, route: f.replace(app, '').replace(/\/page\.tsx$/, '') || '/' }))
  .filter((r) => !r.route.includes('[') && !r.route.includes('('));

const norm = (leaf) => leaf.toLowerCase().replace(/[^a-z0-9]/g, '');
const groups = new Map();
for (const r of routes) {
  const leaf = r.route.split('/').pop();
  if (!leaf) continue;
  const k = norm(leaf);
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push({ ...r, ...fingerprint(r.file) });
}
for (const id of calcIds) {
  const k = norm(id);
  if (groups.has(k)) groups.get(k).push({ route: `/calculators/${id}`, file: null, component: 'calculators/[id] dispatcher', hash: 'dispatcher', tokens: null });
}

// Hub preference when nothing else decides: calculators live under /calculators/, then the topical hubs.
const hubRank = (route) => {
  const order = ['/calculators/', '/gst-tools/', '/loan-tools/', '/insurance-tools/', '/invoicing-tools/', '/corporate-finance/', '/finance-tools/', '/tools/', '/festival-tools/'];
  const i = order.findIndex((h) => route.startsWith(h));
  return i === -1 ? order.length : i;
};

// Share of identifier tokens two components have in common (Jaccard). 1 = same code, ~0.3 = unrelated pages.
const similarity = (a, b) => {
  if (!a?.tokens || !b?.tokens) return null;
  let both = 0;
  for (const t of a.tokens) if (b.tokens.has(t)) both++;
  return both / (a.tokens.size + b.tokens.size - both);
};
const SAME_TOOL = 0.6;

const letters = (route) => route.split('/').pop().split('-').filter((p) => /^[a-z]$/.test(p)).length;

const rows = [];
for (const [key, members] of groups) {
  const uniq = [...new Map(members.map((m) => [m.route, m])).values()];
  if (uniq.length < 2) continue;
  if (uniq.every((m) => m.route.startsWith('/learn/'))) continue; // learn articles share titles across loan types; handled by the content audit
  const indexed = uniq.filter((m) => live.has(`${m.route}/`));
  const sameContent = new Set(uniq.filter((m) => m.hash !== 'dispatcher').map((m) => m.hash)).size <= 1;
  const keep = [...uniq].sort((a, b) =>
    (live.has(`${b.route}/`) - live.has(`${a.route}/`)) ||
    (letters(a.route) - letters(b.route)) || // 'ulip-calculator' over 'u-l-i-p-calculator'
    (/-/.test(b.route.split('/').pop()) - /-/.test(a.route.split('/').pop())) || // readable slugs over squashed ones
    (hubRank(a.route) - hubRank(b.route)) ||
    (a.route.length - b.route.length))[0];
  const keepIndexed = live.has(`${keep.route}/`);
  for (const m of uniq) {
    const sim = m === keep ? 1 : similarity(m, keep);
    const indexed = live.has(`${m.route}/`);
    // Safe to redirect: the same tool (near-identical code) and the copy was never indexed, so no ranking moves.
    // Groups involving the calculators/[id] dispatcher (no source to compare) always go to review.
    const sameTool = sim !== null && sim >= SAME_TOOL;
    let action = 'keep';
    if (m !== keep) action = !indexed && sameTool && (keepIndexed || sim >= 0.9) ? 'redirect' : 'review';
    rows.push({
      group: key,
      route: `${m.route}/`,
      indexed: indexed ? 'yes' : 'no',
      component: m.component || '',
      similarity: sim === null ? '' : sim.toFixed(2),
      action,
      target: m === keep ? '' : `${keep.route}/`,
    });
  }
}

const csv = ['group,route,indexed,component,similarity,action,target', ...rows.map((r) => Object.values(r).map((v) => (/[",]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)).join(','))].join('\n') + '\n';
writeFileSync(join(root, 'docs/growth/duplicate-tools.csv'), csv);
if (process.argv.includes('--json')) console.log(JSON.stringify(rows, null, 2));
const count = (a) => rows.filter((r) => r.action === a).length;
console.log(`groups: ${new Set(rows.map((r) => r.group)).size}, keep: ${count('keep')}, redirect: ${count('redirect')}, review: ${count('review')}`);

// Redirect rules for the 'redirect' rows. Moves that keep the slug and only change the folder are merged
// into one rule per folder pair (":slug(a|b|c)"), so the total stays well under Next's 1,000-route warning.
const strip = (u) => u.replace(/\/$/, '');
const moves = rows.filter((r) => r.action === 'redirect');
const byFolders = new Map();
const rules = [];
for (const r of moves) {
  const [srcDir, srcSlug] = [strip(r.route).split('/').slice(0, -1).join('/'), strip(r.route).split('/').pop()];
  const [dstDir, dstSlug] = [strip(r.target).split('/').slice(0, -1).join('/'), strip(r.target).split('/').pop()];
  if (srcSlug === dstSlug && srcDir) {
    const k = `${srcDir}|${dstDir}`;
    if (!byFolders.has(k)) byFolders.set(k, []);
    byFolders.get(k).push(srcSlug);
  } else {
    rules.push({ source: strip(r.route), destination: r.target });
  }
}
for (const [k, slugs] of byFolders) {
  const [srcDir, dstDir] = k.split('|');
  if (slugs.length === 1) rules.push({ source: `${srcDir}/${slugs[0]}`, destination: `${dstDir}/${slugs[0]}/` });
  else rules.push({ source: `${srcDir}/:slug(${slugs.sort().join('|')})`, destination: `${dstDir}/:slug/` });
}
rules.sort((a, b) => a.source.localeCompare(b.source));
writeFileSync(join(root, 'src/data/redirects/duplicate-redirects.json'), JSON.stringify(rules, null, 2) + '\n');
console.log(`redirect rules: ${rules.length} (for ${moves.length} URLs)`);
