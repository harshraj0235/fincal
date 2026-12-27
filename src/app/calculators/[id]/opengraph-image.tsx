import { calculatorCategories } from '@/data/calculatorData';
import { renderDiscoverImage } from '@/lib/discoverImage';
export const alt = 'MoneyCal.in calculator';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;
export async function generateStaticParams() {
  const ids: { id: string }[] = [];
  calculatorCategories.forEach((cat) => cat.calculators.forEach((c) => ids.push({ id: c.id })));
  return ids;
}
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return renderDiscoverImage(id, 'Calculator');
}
