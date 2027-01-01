import { technologyPosts } from '@/data/technology-posts';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in Technology AI khabar';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return technologyPosts.map((p) => ({ slug: p.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Technology Khabar', technologyPosts.find((p) => p.slug === slug)?.title || 'AI Technology Khabar');
}
