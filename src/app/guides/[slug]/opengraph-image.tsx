import { guides } from '@/data/guides';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in Hindi finance guide';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return guides.length ? guides.map((g) => ({ slug: g.slug })) : [{ slug: '_none' }];
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Hindi Finance Guide', guides.find((g) => g.slug === slug)?.title);
}
