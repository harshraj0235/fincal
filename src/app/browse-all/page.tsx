import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { getAllSitemapEntries, sectionEntries, SITEMAP_SECTIONS } from '@/lib/sitemapEntries';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Browse All Pages — Guides, Calculators, Jobs',
  description: 'MoneyCal ke saare guides, calculators, rates, jobs, schemes aur tools ek jagah.',
  alternates: { canonical: 'https://moneycal.in/browse-all/' },
  openGraph: { title: 'Browse All Pages — MoneyCal', description: 'MoneyCal ke saare guides, calculators, rates, jobs, schemes aur tools ek jagah.', url: 'https://moneycal.in/browse-all/', type: 'website', locale: 'hi_IN', images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal Browse All Pages' }] },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

const LABELS: Record<string, string> = {
  pages: 'Main Pages', calculators: 'Calculators aur Tools', guides: 'Guides',
  jobs: 'Sarkari Jobs', schemes: 'Government Schemes', rates: 'Rates',
  learn: 'Learn', technology: 'Technology', ipo: 'IPO',
};

function labelFor(url: string): string {
  const path = new URL(url).pathname.replace(/^\/|\/$/g, '');
  if (!path) return 'MoneyCal Home';
  return path.split('/').pop()!.replace(/-/g, ' ');
}

export default async function Page() {
  const entries = await getAllSitemapEntries();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-neutral-900 mb-2">Browse All Pages</h1>
      <p className="text-neutral-600 mb-6">
        MoneyCal ke {entries.length} pages — guides, calculators, sona-chandi rates,
        sarkari jobs, schemes aur tools, sab ek jagah.
      </p>
      {SITEMAP_SECTIONS.map((section) => {
        const list = sectionEntries(entries, section);
        if (!list.length) return null;
        return (
          <section key={section} className="mb-8">
            <h2 className="text-lg font-semibold text-neutral-800 mb-3">
              {LABELS[section]} ({list.length})
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1">
              {list.map((e) => (
                <li key={e.url}>
                  <Link href={new URL(e.url).pathname} className="text-sm text-blue-700 hover:underline capitalize">
                    {labelFor(e.url)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
