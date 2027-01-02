import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Flame, ArrowRight } from 'lucide-react';
import { guides } from '@/data/guides';
import { TRENDING_PICKS, TRENDING_UPDATED } from '@/lib/trendingPicks';

export const metadata: Metadata = {
  title: 'Aaj Trending: Sona Bhav, DA, PM Kisan — 3 Jan 2027',
  description:
    'Aaj India me paisa se judi sabse trending cheezein ek jagah — Kitna Milega DA/8th Pay checker, aaj ka sona-chandi bhav, DA tracker, PM Kisan status aur taaza Hindi finance khabar. Roz update.',
  keywords:
    'aaj trending, sona bhav aaj, da arrears kitna milega, 8th pay salary checker, pm kisan status, trending finance news hindi, moneycal trending',
  alternates: { canonical: 'https://moneycal.in/trending/' },
  openGraph: {
    title: 'Aaj Trending — MoneyCal',
    description: 'Sona bhav, DA hisaab, PM Kisan status — aaj ki trending paisa khabar aur tools ek jagah.',
    url: 'https://moneycal.in/trending/',
    type: 'website',
    locale: 'hi_IN',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal Aaj Trending — sona bhav, DA, PM Kisan' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

const ITEM_LIST_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MoneyCal Aaj Trending',
  url: 'https://moneycal.in/trending/',
  itemListElement: TRENDING_PICKS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.title,
    url: `https://moneycal.in${p.href}`,
  })),
};

export default function TrendingPage() {
  const latest = [...guides]
    .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at))
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-[#f4f8ff] font-sans text-slate-900 antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ITEM_LIST_SCHEMA) }} />
      <section className="border-b border-blue-100 bg-white px-4 pb-6 pt-8">
        <div className="mx-auto max-w-5xl">
          <p className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-red-600">
            <Flame className="h-4 w-4" aria-hidden="true" /> Trending · {TRENDING_UPDATED} update
          </p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-5xl">
            आज Trending — पैसा की सबसे चर्चित ख़बर और Tools
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-slate-600 sm:text-lg">
            Google और social media पर आज जो paisa-topic sabse zyada chal raha hai, uska seedha hisaab yahan hai —
            bina login, easy Hindi me. Roz dopahar 3 baje update hota hai.
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            Harsh Raj, Founder &amp; Editor, MoneyCal
          </p>
        </div>
      </section>

      <section className="px-4 py-8" aria-label="Aaj ke trending tools aur khabar">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {TRENDING_PICKS.map((p, i) => (
            <article key={p.href} className={i === 0 ? 'sm:col-span-2' : ''}>
              <Link
                href={p.href}
                className={`group block h-full rounded-3xl p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${
                  i === 0
                    ? 'bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 text-white'
                    : 'border border-blue-100 bg-white'
                }`}
              >
                <p className={`text-[11px] font-black uppercase tracking-[0.25em] ${i === 0 ? 'text-amber-100' : 'text-red-600'}`}>
                  #{i + 1} · {p.tag}
                </p>
                <h2 className={`mt-2 font-black leading-tight ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl text-slate-950'}`}>
                  {p.title}
                </h2>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? 'text-orange-50' : 'text-slate-600'}`}>{p.hindi}</p>
                <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-black ${i === 0 ? 'text-white' : 'text-blue-700'}`}>
                  अभी देखो <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-12" aria-label="Taaza khabrein">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 border-b border-blue-100 pb-3 text-2xl font-black text-slate-950">ताज़ा ख़बरें</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {latest.map((g) => (
              <article key={g.slug}>
                <Link href={`/guides/${g.slug}/`} className="group block h-full rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md">
                  <h3 className="font-black leading-snug text-slate-950 group-hover:underline decoration-blue-500 decoration-2 underline-offset-4">
                    {g.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{g.meta_description}</p>
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            <Link href="/" className="font-bold text-blue-700 hover:underline">MoneyCal Home</Link>
            {' · '}
            <Link href="/guides/" className="font-bold text-blue-700 hover:underline">Saari Khabar</Link>
            {' · '}
            <Link href="/calculators/" className="font-bold text-blue-700 hover:underline">Free Calculators</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
