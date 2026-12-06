// Read-only static audit of the repository. Produces findings; never edits site code.
import fs from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, indianFinancialYear } from './util.mjs';

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || ent.name.startsWith('.')) continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, exts, out);
    else if (exts.some((e) => ent.name.endsWith(e))) out.push(p);
  }
  return out;
}

const rel = (p, root) => path.relative(root, p).split(path.sep).join('/');

/** Route patterns from the App Router tree (page.tsx/page.js files). */
export function appRoutes(root = REPO_ROOT) {
  const appDir = path.join(root, 'src', 'app');
  return walk(appDir, ['page.tsx', 'page.jsx', 'page.js', 'page.ts'])
    .filter((p) => /\/page\.(t|j)sx?$/.test(p))
    .map((p) => '/' + rel(path.dirname(p), appDir).replace(/^\.$/, '').replace(/\/?$/, '/').replace(/^\/+/, ''))
    .map((r) => (r === '/' ? '/' : r.startsWith('/') ? r : '/' + r));
}

export function routeMatcher(routes) {
  const statics = new Set(routes.filter((r) => !r.includes('[')));
  const dyn = routes.filter((r) => r.includes('[')).map((r) => new RegExp('^' + r
    .replace(/\[\[\.\.\.[^\]]+\]\]\/?/g, '(?:.+/)?')
    .replace(/\[\.\.\.[^\]]+\]/g, '.+')
    .replace(/\[[^\]]+\]/g, '[^/]+') + '$'));
  return (url) => {
    const u = url.endsWith('/') ? url : url + '/';
    return statics.has(u) || dyn.some((re) => re.test(u));
  };
}

/** Compare a list of previously-live URLs with the routes this codebase can serve. */
export function liveUrlCoverage(liveUrls, routes) {
  const match = routeMatcher(routes);
  const missing = liveUrls.filter((u) => !match(u));
  const byPrefix = {};
  for (const u of missing) {
    const k = '/' + (u.split('/')[1] || '');
    byPrefix[k] = (byPrefix[k] || 0) + 1;
  }
  return { total: liveUrls.length, unmatched: missing.length, byPrefix: Object.entries(byPrefix).sort((a, b) => b[1] - a[1]), sample: missing.slice(0, 20) };
}

/** canonical URLs that point at the non-trailing-slash variant while next.config has trailingSlash: true. */
export function canonicalSlashIssues(root = REPO_ROOT) {
  const nextConfig = ['next.config.ts', 'next.config.js', 'next.config.mjs'].map((f) => path.join(root, f)).find((f) => fs.existsSync(f));
  const trailingSlash = nextConfig ? /trailingSlash:\s*true/.test(fs.readFileSync(nextConfig, 'utf8')) : false;
  if (!trailingSlash) return { trailingSlash, files: [] };
  const files = [];
  for (const f of walk(path.join(root, 'src'), ['.ts', '.tsx'])) {
    const txt = fs.readFileSync(f, 'utf8');
    const re = /canonical:\s*[`'"](https:\/\/moneycal\.in[^`'"]*)[`'"]/g;
    let m, bad = 0;
    while ((m = re.exec(txt))) {
      const url = m[1];
      if (url === 'https://moneycal.in') continue; // root is handled by Next
      if (!url.endsWith('/')) bad++;
    }
    if (bad) files.push({ file: rel(f, root), count: bad });
  }
  return { trailingSlash, files, total: files.reduce((s, f) => s + f.count, 0) };
}

export function sitemapIssues(root = REPO_ROOT) {
  const f = path.join(root, 'src', 'app', 'sitemap.ts');
  if (!fs.existsSync(f)) return [{ id: 'sitemap-missing', severity: 'high', detail: 'src/app/sitemap.ts not found' }];
  const txt = fs.readFileSync(f, 'utf8');
  const issues = [];
  const urlTemplates = txt.match(/`\$\{BASE_URL\}[^`]*`/g) || [];
  if (urlTemplates.some((t) => !t.endsWith('/`'))) {
    issues.push({ id: 'sitemap-no-trailing-slash', severity: 'high', detail: 'Sitemap URLs are emitted without a trailing slash while next.config sets trailingSlash: true, so every sitemap URL 308-redirects.' });
  }
  if ((txt.match(/lastModified:\s*new Date\(\)/g) || []).length) {
    issues.push({ id: 'sitemap-fake-lastmod', severity: 'medium', detail: 'lastModified is set to the build time for static/calculator URLs; Google ignores lastmod that is not consistently accurate.' });
  }
  for (const section of ['blog', 'news', 'government-schemes', 'ipo', 'learn']) {
    if (!new RegExp(`${section}/\\$\\{`).test(txt)) issues.push({ id: `sitemap-missing-${section}`, severity: 'medium', detail: `No detail URLs for /${section}/… are generated in the sitemap.` });
  }
  return issues;
}

/** Files under calculator/tax/tool directories that mention a tax year older than the previous FY. */
export function staleTaxYearRefs(root = REPO_ROOT, now = new Date()) {
  const fy = indianFinancialYear(now);
  const dirs = ['src/calculators', 'src/app/tools', 'src/app/tax-tools', 'src/app/calculators', 'src/data/calculatorData.ts'];
  const files = dirs.flatMap((d) => {
    const p = path.join(root, d);
    if (!fs.existsSync(p)) return [];
    return fs.statSync(p).isFile() ? [p] : walk(p, ['.ts', '.tsx']);
  });
  const out = [];
  for (const f of files) {
    const txt = fs.readFileSync(f, 'utf8');
    const years = new Set();
    for (const m of txt.matchAll(/\b(?:FY|AY|Budget)\s?-?\s?(20\d\d)(?:\s?-\s?(\d\d))?/g)) years.add(Number(m[1]));
    for (const m of txt.matchAll(/\b(20\d\d)-(\d\d)\b/g)) if ((Number(m[1]) + 1) % 100 === Number(m[2])) years.add(Number(m[1]));
    const stale = [...years].filter((y) => y < fy.start - 1).sort();
    if (stale.length) out.push({ file: rel(f, root), staleYears: stale });
  }
  return { currentFY: fy.label, files: out };
}

const OFF_TOPIC = /\b(box office|movie|film|trailer|actor|actress|marriage|wedding|girlfriend|cricket|ipl|football|fifa|messi|ronaldo|horoscope|rashifal|zodiac|gochar|unboxing|celebrity|bollywood|gossip|villain)\b/i;
const CLICKBAIT = /\b(shocking|no one is telling you|you won'?t believe|100% approval|guaranteed|destroy the competition|secret|insane|scary)\b/i;

/** Classify Discover articles from the metadata index for a quality review queue. */
export function discoverContentRisks(root = REPO_ROOT) {
  const f = path.join(root, 'src', 'data', 'discover', 'metadata.ts');
  if (!fs.existsSync(f)) return { total: 0, offTopic: [], clickbait: [] };
  const txt = fs.readFileSync(f, 'utf8');
  const items = [...txt.matchAll(/"slug":\s*"([^"]+)",\s*"title":\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => ({ slug: m[1], title: m[2] }));
  return {
    total: items.length,
    offTopic: items.filter((i) => OFF_TOPIC.test(i.title) || OFF_TOPIC.test(i.slug.replace(/-/g, ' '))),
    clickbait: items.filter((i) => CLICKBAIT.test(i.title)),
  };
}

/** Claims of professional credentials that the editorial policy cannot verify. */
export function unverifiedCredentialClaims(root = REPO_ROOT) {
  // First-person credential claims only; advice to "consult a SEBI-registered adviser" is fine.
  const re = /(As a Certified Financial Planner|As a CFP\b|I am a (?:Certified Financial Planner|CFP|SEBI[- ]registered)|as a SEBI[- ]registered (?:investment )?advis[oe]r, I)/i;
  return walk(path.join(root, 'src'), ['.tsx', '.ts'])
    .filter((f) => !f.includes('INTEGRATION_EXAMPLES'))
    .filter((f) => re.test(fs.readFileSync(f, 'utf8')))
    .map((f) => rel(f, root));
}

/** Tool inventory derived from src/data/calculatorData.ts plus a component scan. */
export function toolInventory(root = REPO_ROOT, now = new Date()) {
  const f = path.join(root, 'src', 'data', 'calculatorData.ts');
  const rows = [];
  if (fs.existsSync(f)) {
    const txt = fs.readFileSync(f, 'utf8');
    const re = /\{\s*id:\s*'([^']+)',\s*name:\s*'((?:[^'\\]|\\.)*)'([\s\S]*?)(?=\n\s*\{\s*id:\s*'|\n\s*\]\s*,?\s*\n\s*\}|$)/g;
    let m;
    while ((m = re.exec(txt))) {
      const body = m[3];
      if (/^\s*,?\s*description:[^\n]*\n\s*calculators:\s*\[/.test(body)) continue; // category header, not a tool
      const url = (body.match(/\burl:\s*'([^']+)'/) || [])[1] || `/calculators/${m[1]}`;
      const lastUpdated = (body.match(/lastUpdated:\s*'([^']+)'/) || [])[1] || '';
      const hasMethodology = /methodology:/.test(body);
      const nameYear = (m[2].match(/\b(20\d\d)\b/) || [])[1] || '';
      rows.push({ id: m[1], name: m[2].replace(/\\'/g, "'"), url, lastUpdated, hasMethodology, nameYear });
    }
  }
  const comps = walk(path.join(root, 'src', 'calculators'), ['.tsx']).map((p) => path.basename(p, '.tsx'));
  const fy = indianFinancialYear(now);
  return { rows, componentCount: comps.length, staleNamed: rows.filter((r) => r.nameYear && Number(r.nameYear) < fy.start) };
}

export function runRepoAudit({ root = REPO_ROOT, now = new Date() } = {}) {
  const routes = appRoutes(root);
  const liveFile = path.join(root, 'live-urls.json');
  const coverage = fs.existsSync(liveFile) ? liveUrlCoverage(JSON.parse(fs.readFileSync(liveFile, 'utf8')), routes) : null;
  return {
    generated_at: now.toISOString(),
    routes: routes.length,
    coverage,
    canonical: canonicalSlashIssues(root),
    sitemap: sitemapIssues(root),
    staleTax: staleTaxYearRefs(root, now),
    discover: discoverContentRisks(root),
    credentials: unverifiedCredentialClaims(root),
    tools: toolInventory(root, now),
  };
}

/** Convert audit results into opportunity candidates (technical / tool kinds). */
export function auditToCandidates(audit) {
  const c = [];
  if (audit.coverage && audit.coverage.unmatched > 0) {
    c.push({ kind: 'technical', topic: `Resolve ${audit.coverage.unmatched} previously-live URLs with no route (404 risk)`, evidence: [`live-urls.json: ${audit.coverage.unmatched}/${audit.coverage.total} unmatched; top prefixes ${audit.coverage.byPrefix.slice(0, 4).map(([k, v]) => `${k}=${v}`).join(', ')}`], user_need: 25, product_fit: 10, urgency: 15, risk: 'high', approval: 'redirects need owner approval' });
  }
  if (audit.canonical.total) {
    c.push({ kind: 'technical', topic: `Fix ${audit.canonical.total} canonical URLs missing trailing slash in ${audit.canonical.files.length} files`, evidence: ['next.config.ts trailingSlash: true; canonicals point to redirecting URLs'], user_need: 15, product_fit: 10, urgency: 12, risk: 'medium', approval: 'canonical changes need owner approval' });
  }
  for (const s of audit.sitemap) c.push({ kind: 'technical', topic: s.detail, evidence: [s.id], user_need: 15, product_fit: 10, urgency: s.severity === 'high' ? 14 : 8, risk: 'medium', approval: 'sitemap rule changes need owner approval' });
  if (audit.staleTax.files.length) {
    c.push({ kind: 'tool', topic: `Freshness review: ${audit.staleTax.files.length} calculator/tax files reference tax years older than ${audit.staleTax.currentFY}`, evidence: audit.staleTax.files.slice(0, 8).map((f) => `${f.file}: ${f.staleYears.join(',')}`), user_need: 25, product_fit: 10, urgency: 15, risk: 'high', approval: 'formula/rate changes need owner approval' });
  }
  if (audit.discover.offTopic.length) {
    c.push({ kind: 'content-quality', topic: `Review ${audit.discover.offTopic.length} off-topic Discover articles (entertainment/sports/astrology) for consolidate/noindex/remove`, evidence: audit.discover.offTopic.slice(0, 6).map((i) => i.slug), user_need: 10, product_fit: 10, urgency: 8, risk: 'high', approval: 'noindex/removal needs owner approval' });
  }
  if (audit.credentials.length) {
    c.push({ kind: 'content-quality', topic: `Remove or substantiate unverified professional-credential claims in ${audit.credentials.length} files`, evidence: audit.credentials, user_need: 15, product_fit: 10, urgency: 10, risk: 'medium', approval: 'editorial approval' });
  }
  return c;
}
