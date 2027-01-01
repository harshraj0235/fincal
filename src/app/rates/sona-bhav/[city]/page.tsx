import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  CITY_RATES, getCityRate, RATE_DATE_LABEL, RATE_UPDATED_ISO,
  IBJA_GOLD_24K_10G, IBJA_GOLD_22K_10G, IBJA_SILVER_999_KG, GST_PERCENT, inr, withGst,
} from '@/lib/cityRates';

export const dynamicParams = false;
export function generateStaticParams() {
  return CITY_RATES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const c = getCityRate(city);
  if (!c) return { title: 'City not found' };
  const url = `https://moneycal.in/rates/sona-bhav/${c.slug}/`;
  const title = `${c.hindi} में सोने का भाव आज: 22 कैरेट ${inr(IBJA_GOLD_22K_10G / 10)}/ग्राम`;
  const description = `${c.hindi} (${c.state}) में आज सोने-चांदी का भाव — 24 कैरेट ${inr(IBJA_GOLD_24K_10G)}/10 ग्राम, 22 कैरेट ${inr(IBJA_GOLD_22K_10G)}/10 ग्राम, चांदी ${inr(IBJA_SILVER_999_KG)}/किलो (IBJA ${RATE_DATE_LABEL})। GST समेत दुकान का हिसाब, तालिका और FAQ।`;
  return {
    title, description,
    keywords: [`${c.name} gold rate today`, `${c.hindi} सोने का भाव`, `${c.name} silver rate`, '22 carat gold rate', 'aaj sona chandi bhav'],
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', siteName: 'MoneyCal.in', locale: 'hi_IN', modifiedTime: RATE_UPDATED_ISO, authors: ['https://moneycal.in/author/harsh-raj/'], images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: `${c.hindi} सोने का भाव` }] },
    twitter: { card: 'summary_large_image', title, description, images: ['https://moneycal.in/opengraph-image'] },
  };
}

export default async function CityRatePage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCityRate(city);
  if (!c) notFound();
  const url = `https://moneycal.in/rates/sona-bhav/${c.slug}/`;
  const g24g = IBJA_GOLD_24K_10G / 10, g22g = IBJA_GOLD_22K_10G / 10, sil10 = IBJA_SILVER_999_KG / 100;
  const idx = CITY_RATES.findIndex((x) => x.slug === c.slug);
  const nearby = [1, 2, 3, 4, 5, 6].map((o) => CITY_RATES[(idx + o) % CITY_RATES.length]);
  const faq = [
    { q: `${c.hindi} में आज 22 कैरेट सोने का भाव क्या है?`, a: `IBJA के ${RATE_DATE_LABEL} के हिसाब से 22 कैरेट सोना ${inr(g22g)} प्रति ग्राम (${inr(IBJA_GOLD_22K_10G)} प्रति 10 ग्राम) है। ${c.hindi} की दुकान पर इसमें 3% GST और मेकिंग चार्ज जुड़ेगा, इसलिए बिल इससे ऊपर आएगा।` },
    { q: `${c.hindi} में 10 ग्राम सोने का बिल कितना बनेगा?`, a: `24 कैरेट 10 ग्राम का भाव ${inr(IBJA_GOLD_24K_10G)} है, GST समेत ${inr(withGst(IBJA_GOLD_24K_10G))}। 22 कैरेट गहने में मेकिंग चार्ज (आम तौर पर 8–25%) और जुड़ेगा — खरीदने से पहले दुकान से मेकिंग चार्ज लिखकर लें।` },
    { q: `${c.hindi} में चांदी का भाव क्या है?`, a: `999 चांदी ${inr(IBJA_SILVER_999_KG)} प्रति किलो (${inr(sil10)} प्रति 10 ग्राम) है, IBJA ${RATE_DATE_LABEL}। पायल-बिछिया जैसी चीज़ों में मेकिंग चार्ज अलग से लगता है।` },
    { q: 'क्या हर शहर का भाव अलग होता है?', a: 'IBJA भाव पूरे भारत का बेंचमार्क है। शहर के सराफ़ा एसोसिएशन और दुकान के हिसाब से भाव में थोड़ा अंतर (आम तौर पर कुछ सौ रुपये प्रति 10 ग्राम) हो सकता है। MoneyCal हर शहर का पेज इसी IBJA बेस पर GST समेत हिसाब करके देता है ताकि तुलना आसान हो।' },
  ];
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: `${c.hindi} सोने-चांदी का भाव`, url, inLanguage: 'hi-IN', dateModified: RATE_UPDATED_ISO, author: { '@type': 'Person', name: 'Harsh Raj', url: 'https://moneycal.in/author/harsh-raj/' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Rates', item: 'https://moneycal.in/rates/' },
      { '@type': 'ListItem', position: 2, name: 'शहर-वार सोना भाव', item: 'https://moneycal.in/rates/sona-bhav/' },
      { '@type': 'ListItem', position: 3, name: c.hindi, item: url } ] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  const rows: Array<[string, number, number]> = [
    ['सोना 24 कैरेट — 1 ग्राम', g24g, withGst(g24g)],
    ['सोना 24 कैरेट — 10 ग्राम', IBJA_GOLD_24K_10G, withGst(IBJA_GOLD_24K_10G)],
    ['सोना 22 कैरेट — 1 ग्राम', g22g, withGst(g22g)],
    ['सोना 22 कैरेट — 10 ग्राम', IBJA_GOLD_22K_10G, withGst(IBJA_GOLD_22K_10G)],
    ['चांदी 999 — 10 ग्राम', sil10, withGst(sil10)],
    ['चांदी 999 — 100 ग्राम', IBJA_SILVER_999_KG / 10, withGst(IBJA_SILVER_999_KG / 10)],
    ['चांदी 999 — 1 किलो', IBJA_SILVER_999_KG, withGst(IBJA_SILVER_999_KG)],
  ];
  return (
    <main className="bg-[#f6f9ff] px-4 py-8">
      {schema.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <article className="mx-auto max-w-3xl">
        <nav className="text-sm text-slate-500"><Link href="/rates/">Rates</Link> › <Link href="/rates/sona-bhav/">शहर-वार सोना भाव</Link> › {c.hindi}</nav>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">{c.hindi} में सोने का भाव आज — 22 कैरेट {inr(g22g)}/ग्राम, चांदी {inr(IBJA_SILVER_999_KG)}/किलो</h1>
        <p className="mt-2 text-sm text-slate-600">लेखक: <Link className="font-semibold text-blue-700" href="/author/harsh-raj/">Harsh Raj, Founder &amp; Editor</Link> · अपडेट: {RATE_DATE_LABEL} IST</p>
        <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-black text-slate-900">मुख्य बातें</p>
          <ul className="mt-1 list-disc pl-5 text-slate-800">
            <li>{c.hindi} में 22 कैरेट सोना {inr(g22g)}/ग्राम, 24 कैरेट {inr(g24g)}/ग्राम (IBJA बेस भाव)।</li>
            <li>दुकान के बिल में {GST_PERCENT}% GST और गहने पर मेकिंग चार्ज अलग से जुड़ेगा।</li>
            <li>चांदी 999 का भाव {inr(IBJA_SILVER_999_KG)} प्रति किलो है।</li>
          </ul>
        </div>
        <p className="mt-4 leading-relaxed text-slate-800">{c.hindi} ({c.state}) में सोना खरीदने से पहले आज का भाव जानना ज़रूरी है — {c.market}। नीचे की तालिका IBJA (Indian Bullion and Jewellers Association) के {RATE_DATE_LABEL} पर आधारित है। MoneyCal का तरीका साफ़ है: IBJA बेंचमार्क भाव को बेस मानकर हर शहर के लिए GST समेत दुकान का अंदाज़ा हिसाब दिया जाता है; स्थानीय सराफ़ा एसोसिएशन के भाव में थोड़ा अंतर हो सकता है, इसलिए खरीदने से पहले दुकान पर भाव पक्का कर लें।</p>
        <h2 className="mt-6 text-xl font-black text-slate-950">{c.hindi} सोना-चांदी भाव तालिका (GST समेत)</h2>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead><tr className="bg-slate-100"><th className="p-3">धातु / वज़न</th><th className="p-3">IBJA भाव</th><th className="p-3">GST समेत</th></tr></thead>
            <tbody>{rows.map(([label, base, gst]) => (
              <tr key={label} className="border-t border-slate-100"><td className="p-3 font-semibold">{label}</td><td className="p-3">{inr(base)}</td><td className="p-3">{inr(gst)}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <h2 className="mt-6 text-xl font-black text-slate-950">दुकान पर बिल कैसे बनेगा?</h2>
        <p className="mt-2 leading-relaxed text-slate-800">मान लीजिए {c.hindi} में आप 10 ग्राम का 22 कैरेट गहना लेते हैं। सोने का भाव {inr(IBJA_GOLD_22K_10G)}, इस पर मेकिंग चार्ज (मान लें 12%) करीब {inr(IBJA_GOLD_22K_10G * 0.12)}, और कुल पर {GST_PERCENT}% GST — बिल लगभग {inr(withGst(IBJA_GOLD_22K_10G * 1.12))} आएगा। मेकिंग चार्ज दुकान-दुकान पर अलग होता है, इसलिए दो-तीन दुकानों पर तुलना ज़रूर करें और हॉलमार्क (HUID) देखकर ही खरीदें।</p>
        <h2 className="mt-6 text-xl font-black text-slate-950">अक्सर पूछे जाने वाले सवाल</h2>
        {faq.map((f) => (
          <div key={f.q} className="mt-3 rounded-2xl border border-slate-200 bg-white p-4">
            <h3 className="font-bold text-slate-950">{f.q}</h3>
            <p className="mt-1 text-slate-700">{f.a}</p>
          </div>
        ))}
        <h2 className="mt-6 text-xl font-black text-slate-950">दूसरे शहरों का भाव</h2>
        <p className="mt-2 flex flex-wrap gap-2">{nearby.map((n) => (
          <Link key={n.slug} href={`/rates/sona-bhav/${n.slug}/`} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-blue-700 ring-1 ring-slate-200">{n.hindi} सोना भाव</Link>
        ))}</p>
        <p className="mt-4 text-sm text-slate-600">और देखें: <Link className="text-blue-700" href="/rates/sona-bhav/">सभी 50 शहरों का सोना भाव</Link> · <Link className="text-blue-700" href="/gold-rate/">आज का सोना भाव (भारत)</Link> · <Link className="text-blue-700" href="/silver-rate/">चांदी का भाव</Link> · <Link className="text-blue-700" href="/calculators/">सोना/EMI कैलकुलेटर</Link></p>
        <p className="mt-4 text-xs text-slate-500">नोट: यह जानकारी IBJA बेंचमार्क पर आधारित शैक्षणिक जानकारी है, निवेश सलाह नहीं। भाव दिन में बदल सकता है; खरीद से पहले दुकान पर ताज़ा भाव और हॉलमार्क ज़रूर जाँचें।</p>
      </article>
    </main>
  );
}
