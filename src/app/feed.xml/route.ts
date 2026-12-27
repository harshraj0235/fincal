import { guides } from '@/data/guides';
import { jobs } from '@/data/jobs';
import { ratePosts } from '@/data/rates';
import { learnArticles } from '@/data/learnArticles';
export const dynamic = 'force-static';
const esc = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export function GET() {
  const all = [
    ...guides.map(g => ({ title:g.title, url:`https://moneycal.in/guides/${g.slug}/`, desc:g.meta_description, date:g.published_at, img:`https://moneycal.in/guides/${g.slug}/opengraph-image` })),
    ...jobs.map(j => ({ title:j.title, url:`https://moneycal.in/jobs/${j.slug}/`, desc:j.meta_description, date:j.published_at, img:`https://moneycal.in/jobs/${j.slug}/opengraph-image` })),
    ...ratePosts.map(p => ({ title:p.title, url:`https://moneycal.in/rates/${p.slug}/`, desc:p.meta_description, date:p.published_at, img:`https://moneycal.in/rates/${p.slug}/opengraph-image` })),
    ...learnArticles.map(a => ({ title:a.title, url:`https://moneycal.in/learn/${a.slug}/`, desc:a.meta_description, date:a.published_at, img:`https://moneycal.in/learn/${a.slug}/opengraph-image` })),
  ].sort((a,b) => +new Date(b.date) - +new Date(a.date)).slice(0, 100);
  const items = all.map(i => `<item><title>${esc(i.title)}</title><link>${i.url}</link><guid isPermaLink="true">${i.url}</guid><description>${esc(i.desc)}</description><pubDate>${new Date(i.date).toUTCString()}</pubDate><author>Harsh Raj</author><media:content url="${i.img}" medium="image" type="image/png" width="1200" height="675"/></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>MoneyCal — Hindi Finance Khabar, Sarkari Naukri, Yojana</title><link>https://moneycal.in/</link><atom:link href="https://moneycal.in/feed.xml" rel="self" type="application/rss+xml"/><description>India finance news, sarkari jobs, schemes, rates and calculators in Hindi</description><language>hi-IN</language><lastBuildDate>${new Date(all[0]?.date || Date.now()).toUTCString()}</lastBuildDate>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
