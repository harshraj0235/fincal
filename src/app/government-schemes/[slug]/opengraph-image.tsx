import { governmentSchemes } from '@/data/governmentSchemesData';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in sarkari yojana';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  const seen = new Set<string>();
  return governmentSchemes.filter((s: any) => (seen.has(s.slug) ? false : (seen.add(s.slug), true))).map((s: any) => ({ slug: s.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Sarkari Yojana', governmentSchemes.find((s: any) => s.slug === slug)?.title || governmentSchemes.find((s: any) => s.slug === slug)?.name);
}
