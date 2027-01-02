import { guides } from '@/data/guides';
import { ratePosts } from '@/data/rates';
import { ipoPosts } from '@/data/ipo-posts';
import { technologyPosts } from '@/data/technology-posts';
import { jobs } from '@/data/jobs';
export const dynamic = 'force-static';
// Google News sitemap: only genuine news articles from the last 2 days, per
// Google spec. Job-apply pages are excluded — they are JobPosting content,
// not news, and including them dilutes News eligibility signals. Fresh
// result/admit-card/answer-key job pages ARE news and are included.
const esc = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export function GET() {
  const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000;
  const items = [
    ...guides.filter(g => g.kind === 'news-explainer').map(g => ({ url: `https://moneycal.in/guides/${g.slug}/`, title: g.title, date: g.published_at })),
    ...[...ratePosts].sort((a,b)=>+new Date(b.published_at)-+new Date(a.published_at)).slice(0,3).map(p => ({ url: `https://moneycal.in/rates/${p.slug}/`, title: p.title, date: p.published_at })),
    ...ipoPosts.map(p => ({ url: `https://moneycal.in/ipo/${p.slug}/`, title: p.title, date: p.published_at })),
    ...technologyPosts.map(p => ({ url: `https://moneycal.in/technology/${p.slug}/`, title: p.title, date: p.published_at })),
    ...jobs.filter(j => /(result|admit-card|answer-key|scorecard|cut-off)/.test(j.slug)).map(j => ({ url: `https://moneycal.in/jobs/${j.slug}/`, title: j.title, date: j.published_at })),
  ].filter(i => { const d = new Date(i.date).getTime(); return d >= cutoff && d <= Date.now(); })
   .sort((a,b) => +new Date(b.date) - +new Date(a.date)).slice(0, 1000);
  const body = items.map(i => `  <url><loc>${i.url}</loc><news:news><news:publication><news:name>MoneyCal</news:name><news:language>hi</news:language></news:publication><news:publication_date>${new Date(i.date).toISOString()}</news:publication_date><news:title>${esc(i.title)}</news:title></news:news><image:image><image:loc>${i.url}opengraph-image</image:loc><image:title>${esc(i.title)}</image:title></image:image></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
