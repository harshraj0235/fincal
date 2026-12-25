export const dynamic = "force-static";
import { MetadataRoute } from 'next';
import { calculatorCategories } from '@/data/calculatorData';
import { discoverMetadata } from '@/data/discover/metadata';
import { guides } from '@/data/guides';
import { jobs } from '@/data/jobs';
import { contentRegistry } from '@/cms-content/contentRegistry';
import { governmentSchemes } from '@/data/governmentSchemesData';
import { allIpoData } from '@/services/ipoApi';
import { loadAllBlogData } from '@/data/lazyBlogData';
import { SCENARIO_LAKHS, scenarioSlug } from '@/lib/tax/salaryScenarios';
import { CTC_LAKHS, ctcSlug } from '@/lib/salary/ctcScenarios';
import { allSavingsPages } from '@/lib/finance/savingsScenarios';
import { allRetirementPages } from '@/lib/finance/retirementScenarios';
import { allLoanPages } from '@/lib/finance/loanScenarios';
import { allMfPages } from '@/lib/finance/mfScenarios';

const BASE_URL = 'https://moneycal.in';

// Date the tool and hub pages were last reviewed. Update when a tool's formula or content changes,
// rather than stamping every URL with the build time (Google ignores lastmod that always changes).
const SITE_REVIEWED = new Date('2026-12-25');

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

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = new Map<string, Entry>();
  const add = (path: string, lastModified: Date, changeFrequency: Entry['changeFrequency'], priority: number) => {
    const url = abs(path);
    if (!entries.has(url)) entries.set(url, { url, lastModified, changeFrequency, priority });
  };

  // Hubs
  [
    '', '/calculators', '/tools', '/finance-tools', '/tax-tools', '/gst-tools', '/loan-tools', '/bank-tools',
    '/insurance-tools', '/gold-tools', '/ipo', '/gold-rate', '/silver-rate', '/learn', '/blog', '/news',
    '/discover', '/government-schemes', '/guides', '/jobs', '/schemes', '/rates', '/about-us', '/contact-us', '/editorial-policy', '/disclaimer',
  ].forEach((p) => add(p, SITE_REVIEWED, 'daily', p === '' ? 1 : 0.8));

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

  // Sarkari jobs
  jobs.forEach((j) => add(`/jobs/${j.slug}`, toDate(j.updated_at), 'weekly', 0.8));

  // News
  contentRegistry.forEach((a) => add(`/news/${a.slug}`, toDate(a.datePublished), 'weekly', 0.7));

  // Government schemes
  (governmentSchemes as Array<{ slug?: string; lastUpdated?: string }>).forEach((s) => {
    if (s?.slug) add(`/government-schemes/${s.slug}`, toDate(s.lastUpdated), 'monthly', 0.7);
  });

  // IPOs
  allIpoData.forEach((ipo) => ipo?.slug && add(`/ipo/${ipo.slug}`, SITE_REVIEWED, 'weekly', 0.6));

  // Discover
  discoverMetadata.forEach((a) => add(`/discover/${a.slug}`, toDate(a.date), 'weekly', 0.6));

  // Blog (finance posts; astrology posts are left out of the sitemap)
  const posts = await loadAllBlogData();
  posts.forEach((p: { slug?: string; date?: string; updatedAt?: string }) => {
    if (p?.slug && !/astro|horoscope|zodiac|rashifal|lucky-days/.test(p.slug)) add(`/blog/${p.slug}`, toDate(p.updatedAt || p.date), 'monthly', 0.5);
  });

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
