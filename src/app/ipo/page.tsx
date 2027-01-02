import type { Metadata } from 'next';
import Link from 'next/link';
import { ipoPosts } from '@/data/ipo-posts';
import HubFilterList, { type HubCard } from '@/components/HubFilterList';

export const metadata: Metadata = {
  title: 'IPO Khabar Hindi Me — Aaj ke IPO, GMP, Allotment Status',
  description: 'Roz ki IPO khabar Hindi me: aaj kaun se IPO khule hain, price band, lot size, subscription, GMP ka sach aur allotment status check karne ka tareeka. Bina buy/sell salah ke, sirf sahi jaankari.',
  alternates: { canonical: 'https://moneycal.in/ipo/' },
  keywords: 'ipo today, aaj ka ipo, ipo gmp, ipo allotment status, upcoming ipo hindi',
};


const hubSchema = (posts: typeof ipoPosts) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'IPO Khabar Hindi Me — Aaj ke IPO, GMP, Allotment', url: 'https://moneycal.in/ipo/', inLanguage: 'hi-IN', isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
      { '@type': 'ListItem', position: 2, name: 'IPO', item: 'https://moneycal.in/ipo/' },
    ] },
    { '@type': 'ItemList', itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: Math.min(posts.length, 20), itemListElement: posts.slice(0, 20).map((post, i) => ({ '@type': 'ListItem', position: i + 1, name: post.title, url: `https://moneycal.in/ipo/${post.slug}/` })) },
  ],
});

export default function IpoHubPage() {
  const posts = [...ipoPosts].sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at));
  return (
    <main className="mx-auto max-w-6xl px-4 py-10" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema(posts)) }} />
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">MoneyCal IPO · Roz ki IPO khabar</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">IPO — आज के IPO, GMP और Allotment</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        कौन सा IPO खुला है, price band और lot size क्या है, subscription कितना हुआ, allotment कब आएगा —
        हर सवाल का जवाब Hindi में, तालिका के साथ। GMP को हम अनौपचारिक बताकर ही लिखते हैं और
        buy/sell की सलाह नहीं देते — फैसला आपका, जानकारी हमारी।
      </p>

      <HubFilterList
        heading="ताज़ा IPO पोस्ट — filter करो, खोजो, पढ़ो"
        placeholder="IPO khojein… jaise allotment, GMP, listing, company naam"
        loadLabel="Aur IPO posts dikhao"
        unitLabel="IPO posts"
        filters={[['sab', 'सब'], ['allotment', 'Allotment'], ['gmp', 'GMP'], ['subscription', 'Subscription'], ['listing', 'Listing'], ['upcoming', 'Upcoming'], ['guide', 'Guide'], ['anya', 'अन्य']]}
        items={posts.map((post): HubCard => {
          const t = `${post.slug} ${post.title} ${post.primary_keyword}`.toLowerCase();
          const cat = /allotment/.test(t) ? 'allotment'
            : /gmp/.test(t) ? 'gmp'
            : /subscription/.test(t) ? 'subscription'
            : /listing/.test(t) ? 'listing'
            : /upcoming|aayenge|pipeline|january-2027|february/.test(t) ? 'upcoming'
            : /kaise|kya-hota|check-karein|refund/.test(t) ? 'guide' : 'anya';
          return [`/ipo/${post.slug}/`, post.title, post.summary_answer, post.published_at, cat, post.image, post.image_alt];
        })}
      />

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
