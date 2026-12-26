import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { contentRegistry } from '@/cms-content/contentRegistry';
import { newsCategories } from '@/data/newsCategories';

export const metadata: Metadata = {
    robots: { index: false, follow: true },
  title: 'Finance News India: Markets, Economy, Tax and Personal Finance',
  description: 'MoneyCal finance news and explainers for India: markets, economy, tax rules, banking and personal finance, newest first.',
  alternates: { canonical: 'https://moneycal.in/news/' }
};

const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

// Server-rendered so the list of articles is in the HTML.
export default function Page() {
  const articles = [...contentRegistry].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  const latest = articles.slice(0, 30);
  const byCategory = newsCategories
    .map((c) => ({ c, items: articles.filter((a) => a.category === c.slug) }))
    .filter((g) => g.items.length > 0);
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>News</span></nav>
      <h1 className="text-3xl font-bold mb-3">Finance news and explainers for India</h1>
      <p className="text-lg mb-8">News and explainers on markets, the economy, tax rules, banking and personal finance, newest first. {articles.length} articles.</p>

      <h2 className="text-2xl font-semibold mb-4">Latest</h2>
      <ul className="space-y-4 mb-10">
        {latest.map((a) => (
          <li key={a.slug} className="border-b border-slate-100 pb-3">
            <Link href={`/news/${a.slug}/`} className="text-lg font-medium text-blue-700 hover:underline">{a.title}</Link>
            <p className="text-sm text-slate-500">{fmt(a.datePublished)}{a.excerpt ? ` · ${a.excerpt}` : ''}</p>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-4">By topic</h2>
      {byCategory.map(({ c, items }) => (
        <section key={c.slug} className="mb-8">
          <h3 className="text-xl font-semibold mb-2">{c.name} <span className="text-sm font-normal text-slate-500">({items.length})</span></h3>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
            {items.slice(0, 12).map((a) => (
              <li key={a.slug}><Link href={`/news/${a.slug}/`} className="text-blue-700 hover:underline">{a.title}</Link></li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
