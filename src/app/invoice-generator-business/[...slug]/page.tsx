import { notFound } from 'next/navigation';

// This catch-all used to render a generic placeholder calculator for any URL under /invoice-generator-business/, titled after
// whatever the URL said. Real tools have their own folders; unknown paths are now a 404, and indexed legacy
// URLs are redirected to their real tool by src/data/redirects/legacy-redirects.json.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  return [];
}

export default function Page() {
  notFound();
}
