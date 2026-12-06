import type { Metadata } from 'next';
import Link from 'next/link';
import { guides } from '@/data/guides';

export const metadata: Metadata = {
  title: 'Personal Finance Guides for India',
  description: 'Source-checked, editor-reviewed guides to Indian tax, banking, investing and government rules, each with the official sources we used.',
  alternates: { canonical: 'https://moneycal.in/guides/' },
  // Keep the hub out of the index until it has real content.
  ...(guides.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function GuidesIndexPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-slate-900">Personal finance guides</h1>
      <p className="mt-3 text-slate-600">Every guide lists the official sources it relies on and the date its facts were checked.</p>
      {guides.length === 0 ? (
        <p className="mt-8 text-slate-500">New guides are being reviewed. Meanwhile, try our <Link href="/calculators/" className="text-blue-700 underline">calculators</Link>.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`} className="text-xl font-semibold text-blue-700 hover:underline">{g.title}</Link>
              <p className="mt-1 text-slate-600">{g.meta_description}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
