import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { getAllSitemapEntries as buildSitemap } from '@/lib/sitemapEntries';

export const metadata: Metadata = {
  title: 'Sitemap: All MoneyCal Calculators, Guides and Articles',
  description: 'Every MoneyCal page in one place: calculators, tax and salary tables, loan and SIP guides, government schemes, news and learning lessons for India.',
  alternates: {
    canonical: 'https://moneycal.in/sitemap/'
  }
};

const SECTION_NAMES: Record<string, string> = {
  calculators: 'Calculators',
  tools: 'Tools',
  'income-tax': 'Income tax',
  salary: 'Salary',
  loans: 'Loans',
  'mutual-funds': 'Mutual funds',
  blog: 'Blog',
  news: 'News',
  learn: 'Learn',
  'government-schemes': 'Government schemes',
  discover: 'Discover',
  ipo: 'IPO',
  guides: 'Guides',
};

function label(path: string): string {
  const last = path.split('/').filter(Boolean).pop() ?? 'home';
  const text = decodeURIComponent(last).replace(/[-_]+/g, ' ').trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function sectionTitle(key: string): string {
  return SECTION_NAMES[key] ?? label(`/${key}/`);
}

export default async function Page() {
  const entries = await buildSitemap();
  const groups = new Map<string, string[]>();
  const known = new Set(entries.map((e) => new URL(e.url).pathname));
  for (const e of entries) {
    const path = new URL(e.url).pathname;
    if (path === '/' || path === '/sitemap/') continue;
    const key = path.split('/')[1];
    const list = groups.get(key) ?? [];
    list.push(path);
    groups.set(key, list);
  }
  // Big sections first, then the small ones grouped under "More pages".
  const sorted = [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
  const big = sorted.filter(([, v]) => v.length > 1);
  const small = sorted.filter(([, v]) => v.length === 1).map(([, v]) => v[0]).sort();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-3">Sitemap</h1>
      <p className="text-gray-700 mb-8">
        All {entries.length.toLocaleString('en-IN')} MoneyCal pages, grouped by section. Start with the{' '}
        <Link href="/calculators/" className="text-blue-700 underline">calculators</Link> or the{' '}
        <Link href="/income-tax/" className="text-blue-700 underline">income tax hub</Link>.
      </p>
      <nav aria-label="Sections" className="flex flex-wrap gap-2 mb-10">
        {big.map(([key, list]) => (
          <a key={key} href={`#s-${key}`} className="px-3 py-1 rounded-full bg-gray-100 text-sm text-gray-800 hover:bg-gray-200">
            {sectionTitle(key)} ({list.length})
          </a>
        ))}
      </nav>
      {big.map(([key, list]) => (
        <section key={key} id={`s-${key}`} className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {known.has(`/${key}/`) ? <a href={`/${key}/`} className="hover:underline">{sectionTitle(key)}</a> : sectionTitle(key)}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 text-sm text-blue-700 [&_a:hover]:underline">
            {list.sort().map((p) => (
              <li key={p}><a href={p}>{label(p)}</a></li>
            ))}
          </ul>
        </section>
      ))}
      {small.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">More pages</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1 text-sm text-blue-700 [&_a:hover]:underline">
            {small.map((p) => (
              <li key={p}><a href={p}>{label(p)}</a></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
