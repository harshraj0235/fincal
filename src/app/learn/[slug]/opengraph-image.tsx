import { learnArticles } from '@/data/learnArticles';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in finance seekho';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return learnArticles.map((a) => ({ slug: a.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Finance Seekho', learnArticles.find((a: any) => a.slug === slug)?.title);
}
