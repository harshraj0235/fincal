import { guides } from '@/data/guides';
export const dynamic = 'force-static';
const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
export function GET(){
 const items=guides.map(g=>`<item><title>${esc(g.title)}</title><link>https://moneycal.in/guides/${g.slug}/</link><guid>https://moneycal.in/guides/${g.slug}/</guid><description>${esc(g.meta_description)}</description><pubDate>${new Date(g.published_at).toUTCString()}</pubDate>${g.image?`<media:content url="https://moneycal.in/guides/${g.slug}/opengraph-image" medium="image" type="image/png" width="1200" height="675"/>`:''}</item>`).join('');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>MoneyCal Finance Hub</title><link>https://moneycal.in/</link><description>India finance news, guides and calculators</description><language>hi-IN</language>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
