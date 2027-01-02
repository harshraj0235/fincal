// Single source of truth for every indexable URL. The sitemap index
// (/sitemap.xml) points at section sitemaps (/sitemaps/<section>.xml), and
// each section is a partition of this list, so no URL can be missed or
// duplicated across sections. Submit only /sitemap.xml in Search Console.
// Legacy /blog, /news and /discover (~1,643 thin/future-dated pages) are
// deliberately excluded and noindexed: /guides is the indexable news surface.
export const SITEMAP_SECTIONS = ['pages','calculators','guides','jobs','schemes','rates','learn','technology','ipo'] as const;
export type SitemapSection = typeof SITEMAP_SECTIONS[number];

export function sitemapSectionFor(url: string): SitemapSection {
  const p = new URL(url).pathname;
  if (p.startsWith('/guides')) return 'guides';
  if (p.startsWith('/jobs')) return 'jobs';
  if (p.startsWith('/government-schemes') || p.startsWith('/schemes') || p.startsWith('/savings-schemes')) return 'schemes';
  if (p.startsWith('/technology')) return 'technology';
  if (p.startsWith('/ipo')) return 'ipo';
  if (p.startsWith('/rates') || p.startsWith('/gold-rate') || p.startsWith('/silver-rate')) return 'rates';
  if (p.startsWith('/learn')) return 'learn';
  if (/^\/(calculators|tools|finance-tools|tax-tools|gst-tools|loan-tools|bank-tools|insurance-tools|gold-tools|corporate-finance|invoicing-tools|invoice-generator-business|income-tax|salary|loans|mutual-funds|retirement)(\/|$)/.test(p)) return 'calculators';
  return 'pages';
}

export function sectionEntries(entries: SitemapEntry[], section: SitemapSection): SitemapEntry[] {
  return entries.filter((e) => sitemapSectionFor(e.url) === section);
}

export function renderUrlset(entries: SitemapEntry[]): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map((e) => `  <url><loc>${esc(e.url)}</loc><lastmod>${e.lastModified.toISOString().slice(0,10)}</lastmod><changefreq>${e.changeFrequency}</changefreq><priority>${e.priority}</priority></url>`).join('\n')}\n</urlset>`;
}

import { calculatorCategories } from '@/data/calculatorData';
import { guides } from '@/data/guides';
import { ratePosts } from '@/data/rates';
import { learnArticles } from '@/data/learnArticles';
import { jobs } from '@/data/jobs';
import { governmentSchemes } from '@/data/governmentSchemesData';
import { allIpoData } from '@/services/ipoApi';
import { ipoPosts } from '@/data/ipo-posts';
import { technologyPosts } from '@/data/technology-posts';
import { SCENARIO_LAKHS, scenarioSlug } from '@/lib/tax/salaryScenarios';
import { CTC_LAKHS, ctcSlug } from '@/lib/salary/ctcScenarios';
import { allSavingsPages } from '@/lib/finance/savingsScenarios';
import { allRetirementPages } from '@/lib/finance/retirementScenarios';
import { allLoanPages } from '@/lib/finance/loanScenarios';
import { allMfPages } from '@/lib/finance/mfScenarios';
import { CITY_RATES, RATE_UPDATED_ISO } from '@/lib/cityRates';

const BASE_URL = 'https://moneycal.in';

// Date the tool and hub pages were last reviewed. Update when a tool's formula or content changes,
// rather than stamping every URL with the build time (Google ignores lastmod that always changes).
const SITE_REVIEWED = new Date('2026-12-27');

/** Absolute URL with the trailing slash that next.config (trailingSlash: true) serves. */
function abs(path: string): string {
  const clean = path.split('#')[0].split('?')[0];
  if (clean === '' || clean === '/') return `${BASE_URL}/`;
  const withLead = clean.startsWith('/') ? clean : `/${clean}`;
  return `${BASE_URL}${withLead.endsWith('/') ? withLead : `${withLead}/`}`;
}

function toDate(value: unknown): Date {
  const d = value ? new Date(String(value)) : null;
  return d && !Number.isNaN(d.getTime()) && d <= new Date() ? d : SITE_REVIEWED;
}

export type SitemapEntry = { url: string; lastModified: Date; changeFrequency: 'always'|'hourly'|'daily'|'weekly'|'monthly'|'yearly'|'never'; priority: number };
type Entry = SitemapEntry;

export async function getAllSitemapEntries(): Promise<SitemapEntry[]> {
  const entries = new Map<string, Entry>();
  // Never list a URL that 301-redirects: sitemaps must contain only canonical
  // 200 URLs (44 redirected duplicates were listed before this guard).
  const redirectSources = new Set<string>();
  const redirectPrefixes: string[] = [];
  try {
    const fs = await import('fs');
    const path = await import('path');
    for (const line of fs.readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8').split('\n')) {
      const src = line.trim().split(/\s+/)[0];
      if (!src || src.startsWith('#')) continue;
      if (src.endsWith('*')) redirectPrefixes.push(src.slice(0, -1));
      else redirectSources.add(src.endsWith('/') ? src : `${src}/`);
    }
  } catch { /* curated entries still returned */ }
  const add = (path: string, lastModified: Date, changeFrequency: Entry['changeFrequency'], priority: number) => {
    const url = abs(path);
    const pathname = new URL(url).pathname;
    if (redirectSources.has(pathname) || redirectPrefixes.some((pre) => pathname.startsWith(pre))) return;
    if (!entries.has(url)) entries.set(url, { url, lastModified, changeFrequency, priority });
  };

  // Hubs
  [
    '', '/calculators', '/tools', '/finance-tools', '/tax-tools', '/gst-tools', '/loan-tools', '/bank-tools',
    '/insurance-tools', '/gold-tools', '/ipo', '/technology', '/gold-rate', '/silver-rate', '/learn',
    '/government-schemes', '/guides', '/jobs', '/schemes', '/rates', '/mera-moneycal', '/da-tracker', '/kitna-milega', '/pm-kisan-status', '/about-us', '/contact-us', '/editorial-policy', '/corrections-policy', '/disclaimer', '/author/harsh-raj', '/privacy-policy', '/terms-of-service', '/cookie-policy', '/browse-all', '/trending',
  ].forEach((p) => add(p, ['','/trending','/kitna-milega','/browse-all'].includes(p) ? new Date('2027-01-03') : SITE_REVIEWED, 'daily', p === '' ? 1 : 0.8));

  // Calculators and tools
  calculatorCategories.forEach((cat) =>
    cat.calculators.forEach((calc) => {
      const urlPath = calc.url || `/calculators/${calc.id}`;
      if (/^https?:/.test(urlPath) || calc.id === 'take-home-salary-calculator') return; // redirected to ctc-calculator
      add(urlPath, SITE_REVIEWED, 'monthly', 0.9);
    })
  );

  // Income tax cluster: hub and computed salary scenarios
  add('/income-tax', SITE_REVIEWED, 'monthly', 0.9);
  SCENARIO_LAKHS.forEach((l) => add(`/income-tax/${scenarioSlug(l)}`, SITE_REVIEWED, 'monthly', 0.7));
  add('/income-tax/old-vs-new-regime', SITE_REVIEWED, 'monthly', 0.8);

  add('/salary', SITE_REVIEWED, 'monthly', 0.9);
  CTC_LAKHS.forEach((l) => add(`/salary/${ctcSlug(l)}`, SITE_REVIEWED, 'monthly', 0.7));

  add('/loans', SITE_REVIEWED, 'monthly', 0.9);
  allLoanPages().forEach((p) => add(`/loans/${p.slug}`, SITE_REVIEWED, 'monthly', 0.7));

  add('/mutual-funds', SITE_REVIEWED, 'monthly', 0.9);
  allMfPages().forEach((p) => add(`/mutual-funds/${p.slug}`, SITE_REVIEWED, 'monthly', 0.7));
  add('/retirement', SITE_REVIEWED, 'monthly', 0.9);
  allRetirementPages().forEach((p) => add(`/retirement/${p.slug}`, SITE_REVIEWED, 'monthly', 0.7));
  add('/savings-schemes', SITE_REVIEWED, 'monthly', 0.9);
  allSavingsPages().forEach((p) => add(`/savings-schemes/${p.slug}`, SITE_REVIEWED, 'monthly', 0.7));

  // Editor-approved guides from the growth engine
  guides.forEach((g) => add(`/guides/${g.slug}`, toDate(g.updated_at), 'monthly', 0.8));

  // Rates posts and in-depth Learn articles (daily batch)
  ratePosts.forEach((p) => add(`/rates/${p.slug}`, toDate(p.updated_at), 'daily', 0.8));
  // City-wise sona/chandi bhav (50 cities, IBJA base updated daily by rates cron)
  add('/rates/sona-bhav', toDate(RATE_UPDATED_ISO), 'daily', 0.8);
  CITY_RATES.forEach((c) => add(`/rates/sona-bhav/${c.slug}`, toDate(RATE_UPDATED_ISO), 'daily', 0.7));
  learnArticles.forEach((a) => add(`/learn/${a.slug}`, toDate(a.updated_at), 'monthly', 0.8));

  // Sarkari jobs
  jobs.forEach((j) => add(`/jobs/${j.slug}`, toDate(j.updated_at), 'weekly', 0.8));


  // Government schemes
  (governmentSchemes as Array<{ slug?: string; lastUpdated?: string }>).forEach((s) => {
    if (s?.slug) add(`/government-schemes/${s.slug}`, toDate(s.lastUpdated), 'monthly', 0.7);
  });

  // IPOs
  allIpoData.forEach((ipo) => ipo?.slug && add(`/ipo/${ipo.slug}`, SITE_REVIEWED, 'weekly', 0.6));
  ipoPosts.forEach((p) => add(`/ipo/${p.slug}`, toDate(p.updated_at), 'daily', 0.8));

  // Technology / AI news (daily 12 posts)
  technologyPosts.forEach((p) => add(`/technology/${p.slug}`, toDate(p.updated_at), 'daily', 0.8));



  // Real tool/learn pages that exist as routes but were missing from the sitemap
  // (Search Console coverage 2026-12-25: 1,383 discovered-not-indexed). Scan the
  // app router so new tools are included automatically; pruned/thin sections
  // (festival, astro, crypto, games) stay out.
  try {
    const fs = await import('fs');
    const path = await import('path');
    const sections = ['learn', 'finance-tools', 'tax-tools', 'tools', 'gst-tools', 'loan-tools', 'insurance-tools', 'gold-tools', 'bank-tools', 'corporate-finance', 'invoicing-tools', 'invoice-generator-business'];
    const walk = (dir: string, prefix: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.isDirectory()) {
          if (/^\[|^\(|placeholder|programmatic|dispatcher/.test(e.name)) continue;
          walk(path.join(dir, e.name), `${prefix}/${e.name}`);
        } else if (e.name === 'page.tsx' && prefix.split('/').length > 2) {
          add(prefix, SITE_REVIEWED, 'monthly', 0.6);
        }
      }
    };
    for (const s of sections) walk(path.join(process.cwd(), 'src/app', s), `/${s}`);
  } catch { /* sitemap still returns the curated entries above */ }

  return [...entries.values()];
}
