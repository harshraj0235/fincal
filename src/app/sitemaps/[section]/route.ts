import { guides } from '@/data/guides';
import { jobs } from '@/data/jobs';
import { governmentSchemes } from '@/data/governmentSchemesData';
import { calculatorCategories } from '@/data/calculatorData';

export const dynamic = 'force-static';

const BASE = 'https://moneycal.in';
const REVIEWED = '2026-12-25';

export function generateStaticParams() {
  return ['calculators', 'guides', 'jobs', 'schemes', 'rates', 'learn'].map((s) => ({ section: `${s}.xml` }));
}

type Url = { loc: string; lastmod?: string; changefreq?: string; priority?: string };

function sectionUrls(section: string): Url[] {
  switch (section) {
    case 'guides':
      return [
        { loc: `${BASE}/guides/`, changefreq: 'daily', priority: '0.9' },
        ...guides.map((g) => ({ loc: `${BASE}/guides/${g.slug}/`, lastmod: String(g.updated_at).slice(0, 10), changefreq: 'monthly', priority: '0.8' })),
      ];
    case 'jobs':
      return [
        { loc: `${BASE}/jobs/`, lastmod: REVIEWED, changefreq: 'daily', priority: '0.9' },
        ...jobs.map((j) => ({ loc: `${BASE}/jobs/${j.slug}/`, lastmod: String(j.updated_at).slice(0, 10), changefreq: 'weekly', priority: '0.8' })),
      ];
    case 'schemes':
      return [
        { loc: `${BASE}/schemes/`, lastmod: REVIEWED, changefreq: 'daily', priority: '0.9' },
        { loc: `${BASE}/government-schemes/`, lastmod: REVIEWED, changefreq: 'weekly', priority: '0.8' },
        ...(governmentSchemes as Array<{ slug?: string; lastUpdated?: string; status?: string }>)
          .filter((s) => s.slug && s.status !== 'past')
          .map((s) => ({ loc: `${BASE}/government-schemes/${s.slug}/`, lastmod: s.lastUpdated ? String(s.lastUpdated).slice(0, 10) : REVIEWED, changefreq: 'monthly', priority: '0.7' })),
      ];
    case 'rates':
      return ['/rates/', '/gold-rate/', '/silver-rate/', '/ipo/', '/savings-schemes/'].map((p) => ({
        loc: `${BASE}${p}`, lastmod: REVIEWED, changefreq: 'daily', priority: '0.9',
      }));
    case 'learn':
      return [
        { loc: `${BASE}/learn/`, lastmod: REVIEWED, changefreq: 'weekly', priority: '0.9' },
        ...['loans', 'personal-loans', 'home-loans', 'credit-score', 'credit-cards', 'education-loans', 'investing', 'savings-bank', 'insurance', 'taxation', 'gold-loans', 'vehicle-loans', 'business-loans', 'money-management', 'advanced', 'behavioural', 'fintech', 'business']
          .map((t) => ({ loc: `${BASE}/learn/${t}/`, lastmod: REVIEWED, changefreq: 'monthly', priority: '0.7' })),
      ];
    case 'calculators': {
      const seen = new Set<string>();
      const urls: Url[] = [{ loc: `${BASE}/calculators/`, lastmod: REVIEWED, changefreq: 'weekly', priority: '0.9' }];
      calculatorCategories.forEach((cat) =>
        cat.calculators.forEach((calc) => {
          const path = calc.url || `/calculators/${calc.id}`;
          if (/^https?:/.test(path) || calc.id === 'take-home-salary-calculator') return;
          const loc = `${BASE}${path.endsWith('/') ? path : `${path}/`}`;
          if (!seen.has(loc)) { seen.add(loc); urls.push({ loc, lastmod: REVIEWED, changefreq: 'monthly', priority: '0.9' }); }
        }),
      );
      return urls;
    }
    default:
      return [];
  }
}

export async function GET(_req: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const urls = sectionUrls(section.replace(/\.xml$/, ''));
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : ''}${u.priority ? `<priority>${u.priority}</priority>` : ''}</url>`)
    .join('\n')}\n</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
