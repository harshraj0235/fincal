import { jobs } from '@/data/jobs';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in sarkari naukri';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  return jobs.length ? jobs.map((j) => ({ slug: j.slug })) : [{ slug: 'latest-sarkari-jobs' }];
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderDiscoverImage(slug, 'Sarkari Naukri', jobs.find((j: any) => j.slug === slug)?.title);
}
