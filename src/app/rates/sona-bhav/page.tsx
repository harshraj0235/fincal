import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CITY_RATES, RATE_DATE_LABEL, IBJA_GOLD_22K_10G, IBJA_GOLD_24K_10G, IBJA_SILVER_999_KG, inr } from '@/lib/cityRates';

const url = 'https://moneycal.in/rates/sona-bhav/';
export const metadata: Metadata = {
  title: 'शहर-वार सोने का भाव: 50 शहरों में आज का रेट',
  description: `भारत के 50 शहरों में आज सोने-चांदी का भाव — 24 कैरेट ${inr(IBJA_GOLD_24K_10G)}/10 ग्राम, 22 कैरेट ${inr(IBJA_GOLD_22K_10G)}/10 ग्राम, चांदी ${inr(IBJA_SILVER_999_KG)}/किलो (IBJA ${RATE_DATE_LABEL})। अपने शहर का GST समेत हिसाब देखें।`,
  alternates: { canonical: url },
  openGraph: { title: 'शहर-वार सोने का भाव — 50 शहर', description: 'अपने शहर का सोना-चांदी भाव GST समेत तालिका के साथ।', url, type: 'website', locale: 'hi_IN', images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'शहर-वार सोना भाव' }] },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

export default function CityRatesHub() {
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'शहर-वार सोने का भाव', url, inLanguage: 'hi-IN' };
  return (
    <main className="bg-[#f6f9ff] px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">शहर-वार सोने का भाव — 50 शहर</h1>
        <p className="mt-2 text-sm text-slate-600">लेखक: <Link className="font-semibold text-blue-700" href="/author/harsh-raj/">Harsh Raj, Founder &amp; Editor</Link> · अपडेट: {RATE_DATE_LABEL} IST</p>
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-black text-slate-900">मुख्य बातें</p>
          <ul className="mt-1 list-disc pl-5 text-slate-800">
            <li>24 कैरेट सोना {inr(IBJA_GOLD_24K_10G)}/10 ग्राम, 22 कैरेट {inr(IBJA_GOLD_22K_10G)}/10 ग्राम (IBJA बेस)।</li>
            <li>चांदी 999 {inr(IBJA_SILVER_999_KG)} प्रति किलो।</li>
            <li>हर शहर के पेज पर GST समेत दुकान का हिसाब और तालिका है।</li>
          </ul>
        </div>
        <p className="mt-4 leading-relaxed text-slate-800">अपने शहर का नाम चुनें — हर पेज पर 22/24 कैरेट प्रति ग्राम और 10 ग्राम का भाव, चांदी का भाव, GST समेत बिल का हिसाब और सवाल-जवाब मिलेंगे। भाव IBJA बेंचमार्क ({RATE_DATE_LABEL}) पर आधारित है; स्थानीय दुकान के भाव में थोड़ा अंतर हो सकता है।</p>
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CITY_RATES.map((c) => (
            <Link key={c.slug} href={`/rates/sona-bhav/${c.slug}/`} className="rounded-2xl border border-slate-200 bg-white p-3 hover:border-blue-300">
              <span className="font-bold text-slate-950">{c.hindi}</span>
              <span className="block text-xs text-slate-500">{c.state} · 22K {inr(IBJA_GOLD_22K_10G / 10)}/ग्राम</span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-600">और देखें: <Link className="text-blue-700" href="/gold-rate/">आज का सोना भाव</Link> · <Link className="text-blue-700" href="/silver-rate/">चांदी का भाव</Link> · <Link className="text-blue-700" href="/rates/">सभी Rates पोस्ट</Link></p>
      </div>
    </main>
  );
}
