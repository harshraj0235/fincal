import { getAllSitemapEntries, renderUrlset, sectionEntries, SITEMAP_SECTIONS, type SitemapSection } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return SITEMAP_SECTIONS.map((s) => ({ section: `${s}.xml` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const name = section.replace(/\.xml$/, '') as SitemapSection;
  const entries = SITEMAP_SECTIONS.includes(name) ? sectionEntries(await getAllSitemapEntries(), name) : [];
  return new Response(renderUrlset(entries), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
