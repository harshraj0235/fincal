import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import MeraMoneyCalClient, { type MiniJob } from './MeraMoneyCalClient';
import { jobs } from '@/data/jobs';

export const metadata: Metadata = {
  title: 'Mera MoneyCal — DA, Sona Bhav, PM Kisan aur Sarkari Bharti, Ek Page Par',
  description:
    'Basic pay aur shahar save karein (bina login) — aapka DA hisaab, shahar ka gold rate, PM Kisan kist ki sthiti, taaza sarkari bharti aur alert pasand (sona/DA/PM Kisan/naukri), sab ek page par. Jaankari sirf aapke browser me rehti hai.',
  keywords:
    'mera moneycal, DA calculator basic pay, dearness allowance 63 percent, sarkari karmchari salary, gold rate my city, sarkari bharti alert, मेरा मनीकैल',
  alternates: { canonical: 'https://moneycal.in/mera-moneycal/' },
  openGraph: {
    title: 'Mera MoneyCal — Aapka DA, Sone ka Bhav aur Sarkari Bharti',
    description:
      'Bina login apna DA hisaab, shahar ka gold rate aur apne liye sarkari bharti ek page par dekhein.',
    url: 'https://moneycal.in/mera-moneycal/',
    type: 'website',
    locale: 'hi_IN',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

export default function MeraMoneyCalPage() {
  const latest: MiniJob[] = [...jobs]
    .sort((a, b) => (b.published_at || '').localeCompare(a.published_at || ''))
    .slice(0, 40)
    .map((j) => ({ slug: j.slug, title: j.title, category: j.category, organisation: j.organisation }));

  return (
    <main className="bg-[#f6f9ff]">
      <section className="border-b border-blue-100 bg-white px-4 pb-8 pt-8 sm:pt-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
            Bina Login · Sirf Aapke Browser Me Save
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
            मेरा MoneyCal
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-lg">
            Aapka DA hisaab, shahar ka sone ka bhav, PM Kisan kist ki sthiti aur sarkari bharti —
            ek hi page par, har baar taiyaar. Jaise bank app me aapka balance, waise yahan aapka paisa.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <Link href="/da-tracker/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              DA Tracker
            </Link>
            <Link href="/pm-kisan-status/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              PM Kisan Status
            </Link>
            <Link href="/gold-rate/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Gold Rate Today
            </Link>
            <Link href="/jobs/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Sarkari Jobs
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-6">
        <MeraMoneyCalClient jobs={latest} />
      </div>
    </main>
  );
}
