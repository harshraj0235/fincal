import { ipoPosts } from '@/data/ipo-posts';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in IPO khabar';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return ipoPosts.map((p) => ({ slug: p.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'IPO Khabar', ipoPosts.find((p: any) => p.slug === slug)?.title);
}
