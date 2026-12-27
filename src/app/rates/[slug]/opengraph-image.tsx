import { ratePosts } from '@/data/rates';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in aaj ke rates';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return ratePosts.map((p) => ({ slug: p.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Aaj Ke Rates', ratePosts.find((p: any) => p.slug === slug)?.title);
}
