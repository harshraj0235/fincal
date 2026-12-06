import type { Metadata } from 'next';
import GoldToolPage from '../gold-tool-page/GoldToolPage';
import { goldTools, findGoldTool } from '@/data/goldTools';

// One page per tool in src/data/goldTools.ts. Any other path is a 404 (no placeholder pages).
export const dynamicParams = false;

export function generateStaticParams() {
  return goldTools.map((t) => ({ slug: [t.slug] }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = findGoldTool(slug[slug.length - 1]);
  if (!tool) return {};
  const url = `https://moneycal.in/gold-tools/${tool.slug}/`;
  return {
    title: tool.seo?.title ?? tool.name,
    description: tool.seo?.description ?? tool.description,
    alternates: { canonical: url },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return <GoldToolPage slug={slug[slug.length - 1]} />;
}
