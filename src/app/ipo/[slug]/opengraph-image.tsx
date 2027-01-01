import { ipoPosts } from '@/data/ipo-posts';
import { allIpoData } from '@/services/ipoApi';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in IPO khabar';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  const slugs = new Set<string>();
  ipoPosts.forEach((p) => slugs.add(p.slug));
  allIpoData.forEach((ipo) => ipo?.slug && slugs.add(ipo.slug));
  return [...slugs].map((slug) => ({ slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'IPO Khabar', ipoPosts.find((p: any) => p.slug === slug)?.title || `${allIpoData.find((i) => i.slug === slug)?.name || 'IPO'} IPO`);
}
