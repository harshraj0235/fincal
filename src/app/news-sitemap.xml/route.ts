import { guides } from '@/data/guides';
import { jobs } from '@/data/jobs';
import { ratePosts } from '@/data/rates';
export const dynamic = 'force-static';
// Google News sitemap: only articles from the last 2 days, per Google spec.
const esc = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export function GET() {
  const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const items = [
    ...guides.map(g => ({ url: `https://moneycal.in/guides/${g.slug}/`, title: g.title, date: g.published_at })),
    ...jobs.map(j => ({ url: `https://moneycal.in/jobs/${j.slug}/`, title: j.title, date: j.published_at })),
    ...ratePosts.map(p => ({ url: `https://moneycal.in/rates/${p.slug}/`, title: p.title, date: p.published_at })),
  ].filter(i => { const d = new Date(i.date).getTime(); return d >= cutoff && d <= Date.now(); })
   .sort((a,b) => +new Date(b.date) - +new Date(a.date));
  const body = items.map(i => `  <url><loc>${i.url}</loc><news:news><news:publication><news:name>MoneyCal</news:name><news:language>hi</news:language></news:publication><news:publication_date>${new Date(i.date).toISOString()}</news:publication_date><news:title>${esc(i.title)}</news:title></news:news></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n${body}\n</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
