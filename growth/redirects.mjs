#!/usr/bin/env node
// Builds permanent redirects for previously-live URLs (live-urls.json) that this codebase no longer serves.
// Every destination is checked against the app's routes (and known slugs for dynamic routes) before it is written,
// so a redirect never points at a 404. Output: src/data/redirects/legacy-redirects.json, read by next.config.ts.
//
//   node growth/redirects.mjs            write the file and print a summary
//   node growth/redirects.mjs --check    exit 1 if the file is out of date (used in CI)
import fs from 'node:fs';
import path from 'node:path';
import { appRoutes, routeMatcher } from './lib/repoAudit.mjs';
import { repoPath } from './lib/util.mjs';

const OUT = repoPath('src/data/redirects/legacy-redirects.json');

const read = (p) => (fs.existsSync(repoPath(p)) ? fs.readFileSync(repoPath(p), 'utf8') : '');
const SLUG_RE = /["']?slug["']?\s*:\s*['"`]([a-z0-9][a-z0-9-]*)['"`]/g;
const slugsIn = (...files) => new Set(files.flatMap((f) => [...read(f).matchAll(SLUG_RE)].map((m) => m[1])));
/** Every slug declared anywhere under a directory (recursive). Deliberately broad: a slug we fail to see would
 *  turn a live article into a redirect, while an extra slug only means one fewer redirect. */
function slugsUnder(dir) {
  const out = new Set();
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(ts|tsx|js|json)$/.test(e.name) && !p.includes('redirects')) for (const m of fs.readFileSync(p, 'utf8').matchAll(SLUG_RE)) out.add(m[1]);
    }
  };
  walk(repoPath(dir));
  return out;
}

function listDir(dir) {
  const abs = repoPath(dir);
  return fs.existsSync(abs) ? fs.readdirSync(abs, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name) : [];
}

const tokens = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !/^(20\d\d|the|and|for|in|of|a|to|guide|india|complete|how|your|with|best|vs)$/.test(t));
function overlap(a, b) {
  const A = new Set(tokens(a));
  const B = new Set(tokens(b));
  if (!A.size || !B.size) return 0;
  let n = 0;
  for (const t of A) if (B.has(t) || [...B].some((x) => x.length > 3 && (x.startsWith(t) || t.startsWith(x)))) n++;
  return n / Math.min(A.size, B.size);
}
/** Share of the source slug's tokens found in the candidate (strict: every word of a tool name must match). */
function coverage(src, cand) {
  const A = tokens(src);
  const B = new Set(tokens(cand));
  if (!A.length) return 0;
  return A.filter((t) => B.has(t) || [...B].some((x) => x.length > 3 && (x.startsWith(t) || t.startsWith(x)))).length / A.length;
}
function best(slug, candidates, min = 0.5) {
  let top = null;
  let score = 0;
  for (const c of candidates) {
    const s = overlap(slug, c);
    if (s > score) { score = s; top = c; }
  }
  return score >= min ? top : null;
}

export function buildRedirects({ raw = false } = {}) {
  const routes = appRoutes();
  const matchRoute = routeMatcher(routes);
  const staticRoutes = routes.filter((r) => !r.includes('['));
  const known = {
    news: slugsIn('src/cms-content/contentRegistry.ts'),
    discover: slugsIn('src/data/discover/metadata.ts'),
    blog: slugsUnder('src/data'),
  };
  const dynamicOk = { '/news/': known.news, '/discover/': known.discover, '/blog/': known.blog };

  // Pages the production build actually serves (growth/served-routes.mjs). When present it is the only source of
  // truth: catch-all placeholder routes and dynamic routes without that slug are not served in a static export.
  // Pages that the duplicate-tool rules redirect elsewhere are never a redirect target (no chains).
  const dupSources = new Set((JSON.parse(read('src/data/redirects/duplicate-redirects.json') || '[]')).flatMap((r) => {
    const m = r.source.match(/^(.*)\/:slug\(([^)]+)\)$/);
    return m ? m[2].split('|').map((x) => `${m[1]}/${x}/`) : [r.source.endsWith('/') ? r.source : `${r.source}/`];
  }));
  const servedSnapshot = fs.existsSync(repoPath('growth/data/served-routes.json')) ? new Set(JSON.parse(read('growth/data/served-routes.json'))) : null;

  /** True when the path is served: a static route, or a dynamic route whose slug is known to exist. */
  const served = (p) => {
    const u = p.endsWith('/') ? p : `${p}/`;
    if (servedSnapshot) return servedSnapshot.has(u);
    if (staticRoutes.includes(u)) return true;
    for (const [prefix, set] of Object.entries(dynamicOk)) {
      if (u.startsWith(prefix)) {
        const rest = u.slice(prefix.length).replace(/\/$/, '');
        return !rest.includes('/') && set.has(rest);
      }
    }
    const calc = u.match(/^\/calculators\/([^/]+)\/$/);
    if (calc && !staticRoutes.includes(u)) return calculatorIdSet.has(calc[1]);
    return matchRoute(u) && !/\/(news|discover|blog)\//.test(u);
  };

  const learnSections = {
    'advanced-specialised-finance': 'advanced', 'specialised-finance': 'advanced',
    'behavioural-finance-money-psychology': 'behavioural', 'behavioural-finance': 'behavioural', 'money-psychology': 'behavioural',
    'business-finance-entrepreneurship': 'business', startup: 'business',
    'fintech-digital-payments': 'fintech', 'digital-payments': 'fintech',
    'insurance-retirement': 'insurance', retirement: 'insurance',
    'investing-wealth': 'investing', wealth: 'investing',
    'savings-bank-products': 'savings-bank',
    'taxation-compliance': 'taxation', tax: 'taxation', compliance: 'taxation',
    budgeting: 'money-management',
  };
  const calculatorIds = [...read('src/data/calculatorData.ts').matchAll(/\bid:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  const toolUrls = [
    ...staticRoutes.filter((r) => /^\/(tools|tax-tools|gst-tools|loan-tools|finance-tools|bank-tools|insurance-tools|gold-tools|calculators)\/[^/]+\/$/.test(r)),
    ...calculatorIds.map((id) => `/calculators/${id}/`),
  ];
  const calculatorIdSet = new Set(calculatorIds);

  // Hand-picked targets where name matching picks the wrong tool. Each is still checked by served() below.
  const overrides = {
    '/tools/loan-emi-calculator/': '/calculators/emi-calculator/',
    '/tools/emi-affordability/': '/loan-tools/loan-affordability-calculator/',
    '/tools/composition-scheme-eligibility-checker/': '/gst-tools/composition-scheme-checker/',
    '/calculators/home-loan-emi-calculator/': '/calculators/home-loan-calculator/',
    '/calculators/personal-loan-emi-calculator/': '/calculators/personal-loan-calculator/',
    '/calculators/car-loan-emi-calculator/': '/calculators/car-loan-calculator/',
    '/calculators/cagr-calculator/': '/cagrcalculator/',
    '/calculators/intrinsic-value-calculator/': '/intrinsic-value-calculator/',
    '/calculators/stock-screener/': '/stock-screener/',
    '/calculators/loan-eligibility/': '/loan-tools/loan-affordability-calculator/',
  };

  function resolve(p) {
    if (overrides[p] && served(overrides[p])) return overrides[p];
    const segs = p.split('/').filter(Boolean);
    const [top, second, third] = segs;
    if (served(p)) return p;
    if (top === 'news' && segs.length === 3 && known.news.has(third)) return `/news/${third}/`;
    if (top === 'news') return '/news/';
    if (top === 'learn') {
      const section = learnSections[second] || second;
      if (!served(`/learn/${section}/`)) return '/learn/';
      if (!third) return `/learn/${section}/`;
      const child = best(third, listDir(`src/app/learn/${section}`));
      return child ? `/learn/${section}/${child}/` : `/learn/${section}/`;
    }
    if (top === 'stock-market' && second && served(`/${second}/`)) return `/${second}/`;
    if (top === 'stock-market') return '/stock-market/';
    if (top === 'exceltool' || top === 'excel-tools') {
      if (second && known.blog.has(second)) return `/blog/${second}/`;
      return '/excel-tools/';
    }
    if (top === 'category') return '/calculator-categories/';
    if (top === 'blog') return '/blog/';
    if (top === 'web-stories') return '/news/';
    if (top === 'discover') return '/discover/';
    if (/^(tools|gst-tools|calculators|loan-tools|finance-tools|bank-tools|insurance-tools|gold-tools|tax-tools|corporate-finance|festival-tools|invoice-generator-business)$/.test(top)) {
      if (top !== 'tools' && top !== 'gst-tools' && top !== 'calculators') {
        // Same slug anywhere under this hub (e.g. /finance-tools/pdf-converters/x -> /finance-tools/salary-slip/x/).
        const slug = segs[segs.length - 1];
        const under = servedSnapshot ? [...servedSnapshot].filter((u) => u.startsWith(`/${top}/`) && u.endsWith(`/${slug}/`)) : [];
        if (under.length === 1) return under[0];
        const anywhere = servedSnapshot ? [...servedSnapshot].filter((u) => u.endsWith(`/${slug}/`) && /-tools\/|^\/calculators\/|^\/tools\//.test(u)) : [];
        if (anywhere.length === 1) return anywhere[0];
        // Same slug with different hyphenation (80c-deduction-x vs 80cdeduction-x vs 80-c-deduction-x).
        const flat = (x) => x.replace(/-/g, '');
        const leaf = (u) => u.split('/').filter(Boolean).pop();
        const fuzzy = servedSnapshot ? [...servedSnapshot].filter((u) => u.startsWith(`/${top}/`) && flat(leaf(u)) === flat(slug)) : [];
        const singles = (u) => leaf(u).split('-').filter((t) => t.length === 1).length;
        const kept = fuzzy.filter((u) => !dupSources.has(u)).sort((x, y) => singles(x) - singles(y) || x.length - y.length);
        if (kept.length >= 1) return kept[0];
        if (segs.length > 2 && served(`/${top}/${second}/`)) return `/${top}/${second}/`;
        if (served(`/${top}/`)) return `/${top}/`;
      }
      const slug = segs[segs.length - 1];
      // Same slug under another hub first (e.g. /tools/sip-calculator -> /calculators/sip-calculator/).
      const exact = toolUrls.find((u) => u.endsWith(`/${slug}/`));
      if (exact) return exact;
      const names = toolUrls.map((u) => u.split('/').filter(Boolean)[1]);
      const hit = best(slug, names.filter((n) => coverage(slug, n) === 1 && coverage(n, slug) >= 0.5), 1);
      const url = hit && toolUrls.find((u) => u.endsWith(`/${hit}/`));
      if (url) return url;
      if (top === 'calculators') return '/calculators/';
      return top === 'gst-tools' || /gst|itc|hsn|rcm|gstr/.test(slug) ? '/gst-tools/' : '/tools/';
    }
    const topicHubs = {
      'insurance-niche': '/insurance-tools/', 'land-records': '/government-schemes/', 'macro-trends': '/news/',
      'msme-subsidies': '/government-schemes/', 'scam-diagnostics': '/news/', scholarships: '/government-schemes/',
      'taxation-2026': '/tax-tools/', 'trading-terminals': '/stock-market/', 'youth-banking': '/bank-tools/',
      'religious-tools': '/festival-finance-money/', series: '/learn/',
    };
    if (topicHubs[top] && served(topicHubs[top])) return topicHubs[top];
    return null;
  }

  const live = JSON.parse(read('live-urls.json') || '[]');
  const redirects = [];
  const unresolved = [];
  const seen = new Set();
  for (const raw of live) {
    const p = raw.endsWith('/') ? raw : `${raw}/`;
    if (seen.has(p)) continue;
    seen.add(p);
    const isHi = p.startsWith('/hi/') || p === '/hi/';
    const english = isHi ? p.replace(/^\/hi/, '') || '/' : p;
    if (!isHi && served(p)) continue;
    const dest = english === '/' ? '/' : resolve(english);
    if (!dest) { unresolved.push(p); continue; }
    if (!served(dest) && dest !== '/') { unresolved.push(p); continue; }
    if (dest === p) continue;
    redirects.push({ source: p, destination: dest });
  }
  redirects.sort((a, b) => a.source.localeCompare(b.source));
  return { redirects: raw ? redirects : compact(redirects), unresolved };
}

/**
 * Drop entries that next.config.ts's pattern rules already produce, keeping the list (and per-request
 * matching cost) small:  /hi/:path* -> /:path*  and  /news/:category/:slug (and its /hi/ form) -> /news/:slug.
 */
export function compact(redirects) {
  const explicit = new Map(redirects.map((r) => [r.source, r.destination]));
  const byPattern = (src) => {
    const news = src.match(/^(?:\/hi)?\/news\/[^/]+\/([^/]+)\/$/);
    if (news) return `/news/${news[1]}/`;
    if (src.startsWith('/hi/')) {
      const en = src.slice(3);
      return explicit.get(en) ?? en; // /hi/x -> /x, then x's own redirect (one more hop) if it has one
    }
    return null;
  };
  return redirects.filter((r) => {
    if (r.source.startsWith('/hi/')) {
      const en = r.source.slice(3);
      // Keep /hi/ entries whose English path also redirects, so they resolve in one hop.
      if (r.destination === en) return false;
      if (/^\/news\/[^/]+\/[^/]+\/$/.test(en) && byPattern(r.source) === r.destination) return false;
      return true;
    }
    return byPattern(r.source) !== r.destination;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { redirects, unresolved } = buildRedirects();
  const body = `${JSON.stringify(redirects, null, 1)}\n`;
  if (process.argv.includes('--check')) {
    const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (current !== body) { console.error('legacy-redirects.json is out of date: run node growth/redirects.mjs'); process.exit(1); }
    console.log(`ok: ${redirects.length} redirects`);
  } else {
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, body);
    const byDest = {};
    for (const r of redirects) byDest[r.destination] = (byDest[r.destination] || 0) + 1;
    console.log(`wrote ${redirects.length} redirects; unresolved ${unresolved.length}`);
    console.log('top destinations', Object.entries(byDest).sort((a, b) => b[1] - a[1]).slice(0, 12));
    if (unresolved.length) console.log('unresolved sample', unresolved.slice(0, 15));
  }
}
