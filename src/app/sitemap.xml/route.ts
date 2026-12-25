import { getAllSitemapEntries, sectionEntries, SITEMAP_SECTIONS } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

// Sitemap index: the ONE sitemap to submit in Search Console. It lists a
// section sitemap per content type; together they cover every indexable URL
// (partition of the shared entry list). Per-section lastmod is the newest
// real content date in that section, so Google recrawls only changed
// sections instead of re-reading thousands of URLs.
export async function GET() {
  const entries = await getAllSitemapEntries();
  const items = SITEMAP_SECTIONS.map((section) => {
    const list = sectionEntries(entries, section);
    const lastmod = list.reduce((max, e) => (e.lastModified > max ? e.lastModified : max), new Date(0));
    return `  <sitemap><loc>https://moneycal.in/sitemaps/${section}.xml</loc><lastmod>${lastmod.toISOString().slice(0, 10)}</lastmod></sitemap>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</sitemapindex>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
