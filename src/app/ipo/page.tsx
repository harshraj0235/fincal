import type { Metadata } from 'next';
import Link from 'next/link';
import { ipoPosts } from '@/data/ipo-posts';

export const metadata: Metadata = {
  title: 'IPO Khabar Hindi Me — Aaj ke IPO, GMP, Allotment Status',
  description: 'Roz ki IPO khabar Hindi me: aaj kaun se IPO khule hain, price band, lot size, subscription, GMP ka sach aur allotment status check karne ka tareeka. Bina buy/sell salah ke, sirf sahi jaankari.',
  alternates: { canonical: 'https://moneycal.in/ipo/' },
  keywords: 'ipo today, aaj ka ipo, ipo gmp, ipo allotment status, upcoming ipo hindi',
};


const HUB_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'IPO Khabar Hindi Me — Aaj ke IPO, GMP, Allotment', url: 'https://moneycal.in/ipo/', inLanguage: 'hi-IN', isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
      { '@type': 'ListItem', position: 2, name: 'IPO', item: 'https://moneycal.in/ipo/' },
    ] },
  ],
};

export default function IpoHubPage() {
  const posts = [...ipoPosts].sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at));
  return (
    <main className="mx-auto max-w-6xl px-4 py-10" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB_SCHEMA) }} />
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">MoneyCal IPO · Roz ki IPO khabar</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">IPO — आज के IPO, GMP और Allotment</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        कौन सा IPO खुला है, price band और lot size क्या है, subscription कितना हुआ, allotment कब आएगा —
        हर सवाल का जवाब Hindi में, तालिका के साथ। GMP को हम अनौपचारिक बताकर ही लिखते हैं और
        buy/sell की सलाह नहीं देते — फैसला आपका, जानकारी हमारी।
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-black text-slate-900">ताज़ा IPO पोस्ट</h2>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {posts.slice(0, 24).map((post) => (
            <li key={post.slug} className="overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg">
              <Link href={`/ipo/${post.slug}/`} className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.image_alt} width={1200} height={675} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                <span className="block p-5">
                  <span className="block text-lg font-extrabold leading-snug text-slate-900">{post.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600">{post.summary_answer}</span>
                  <span className="mt-3 block font-bold text-blue-700">पढ़ो →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-black">IPO के साथ हिसाब भी</h2>
        <p className="mt-2 max-w-2xl text-slate-300">Listing gain पर tax, SIP से लंबी अवधि की योजना — calculator से अपना हिसाब खुद करो।</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/calculators/sip-calculator/" className="rounded-full bg-lime-300 px-5 py-2.5 font-bold text-slate-950">SIP कैलकुलेटर</Link>
          <Link href="/guides/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Daily Finance Khabar</Link>
          <Link href="/rates/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Aaj ke Rates</Link>
        </div>
      </section>
      <p className="mt-8 text-sm text-slate-500">
        Disclaimer: यह सामान्य जानकारी है, निवेश सलाह नहीं। IPO निवेश बाज़ार जोखिम के अधीन है।
        आवेदन से पहले कंपनी का RHP पढ़ें। GMP अनौपचारिक grey market का संकेत मात्र है।
      </p>
    </main>
  );
}
