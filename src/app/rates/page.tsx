import type { Metadata } from 'next';
import Link from 'next/link';
import { ratePosts } from '@/data/rates';
import HubFilterList, { type HubCard } from '@/components/HubFilterList';
import { CALCULATOR_COUNT_LABEL } from '@/lib/siteFacts';

export const metadata: Metadata = {
  title: 'Aaj ke Rates — Gold Rate, Silver Rate, FD Rates, PPF Interest',
  description: 'Roz ke important rates ek jagah: gold rate today, silver rate today, bank FD rates, PPF/SSY/NSC interest rates, home loan rates aur IPO GMP — Hindi me, calculator ke saath.',
  alternates: { canonical: 'https://moneycal.in/rates/' },
  keywords: 'gold rate today, silver rate today, FD rates, PPF interest rate, aaj ka sona bhav, सोने का भाव',
};

const RATES = [
  { name: 'Gold Rate Today', hindi: 'Aaj ka sone ka bhav', href: '/gold-rate/', desc: '22K aur 24K gold rates, sheher ke hisaab se' },
  { name: 'Silver Rate Today', hindi: 'Aaj ka chandi ka bhav', href: '/silver-rate/', desc: 'Silver price per gram/kg, daily update' },
  { name: 'FD Rates', hindi: 'Bank FD byaaj dar', href: '/calculators/fd-calculator/', desc: 'SBI, HDFC, ICICI FD rates + maturity calculator' },
  { name: 'PPF Interest Rate', hindi: 'PPF byaaj dar', href: '/calculators/ppf-calculator/', desc: 'PPF 7.1% (Oct–Dec 2026), maturity hisaab' },
  { name: 'Small Savings Rates', hindi: 'SSY, NSC, SCSS rates', href: '/savings-schemes/', desc: 'Sukanya 8.2%, SCSS 8.2%, NSC 7.7%, KVP 7.5%' },
  { name: 'Home Loan Rates', hindi: 'Home loan byaaj dar', href: '/calculators/home-loan-calculator/', desc: 'EMI hisaab repo rate 6.00% ke baad ke rates par' },
  { name: 'IPO GMP Today', hindi: 'IPO grey market premium', href: '/ipo/', desc: 'Current aur upcoming IPO, GMP, allotment' },
  { name: 'EPF Interest Rate', hindi: 'PF byaaj dar', href: '/calculators/epf-calculator/', desc: 'EPF 8.25% FY2025-26, balance hisaab' },
];


const hubSchema = () => { const posts=[...ratePosts].sort((a,b)=>+new Date(b.published_at)-+new Date(a.published_at)).slice(0,20); return {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Aaj ke Rates — Gold, Silver, FD, PPF', url: 'https://moneycal.in/rates/', inLanguage: 'hi-IN', isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
      { '@type': 'ListItem', position: 2, name: 'Rates', item: 'https://moneycal.in/rates/' },
    ] },
    { '@type': 'ItemList', itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: posts.length, itemListElement: posts.map((post, i) => ({ '@type': 'ListItem', position: i + 1, name: post.title, url: `https://moneycal.in/rates/${post.slug}/` })) },
  ],
}; };

export default function RatesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema()) }} />
      <p className="text-xs font-black uppercase tracking-widest text-red-600">MoneyCal Rates · Roz ke bhav</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Aaj ke Rates — Gold, Silver, FD, PPF</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        Sona-chandi ka bhav ho ya bank FD ki dar — paisa lagane se pehle rate check karna sabse pehla kaam hai.
        Yahan har rate ke saath calculator bhi hai, taaki sirf bhav nahi, apna fayda bhi hisaab kar sako.
      </p>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {RATES.map((r) => (
          <li key={r.href} className="rounded-3xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
            <Link href={r.href} className="block">
              <h2 className="text-lg font-extrabold leading-snug text-slate-900">{r.name}</h2>
              <p className="text-sm font-semibold text-blue-700">{r.hindi}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{r.desc}</p>
              <p className="mt-3 font-bold text-blue-700">Check karo →</p>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-slate-600">Apne sheher ka sona bhav: <Link href="/rates/sona-bhav/" className="font-bold text-blue-700 underline">50 sheher ke rate dekho →</Link></p>
      <HubFilterList
        heading="Rate posts — filter karo, khojo, padho"
        placeholder="Rate khojein… jaise sona, chandi, FD, PPF"
        loadLabel="Aur rate posts dikhao"
        unitLabel="rate posts"
        filters={[['sab', 'सब'], ['sona', 'सोना'], ['chandi', 'चांदी'], ['bank', 'Bank / FD'], ['bachat', 'PPF / Bachat'], ['loan', 'Loan'], ['anya', 'अन्य']]}
        items={[...ratePosts]
          .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at))
          .map((post): HubCard => {
            const t = `${post.slug} ${post.title} ${post.primary_keyword}`.toLowerCase();
            const cat = /silver|chandi|चांदी/.test(t) ? 'chandi'
              : /gold|sona|सोना|सोने/.test(t) ? 'sona'
              : /\bfd\b|fixed deposit|bank/.test(t) ? 'bank'
              : /ppf|sukanya|nsc|scss|epf|bachat/.test(t) ? 'bachat'
              : /loan|emi/.test(t) ? 'loan' : 'anya';
            return [`/rates/${post.slug}/`, post.title, post.summary_answer, post.published_at, cat, post.image, post.image_alt];
          })}
      />
      <section className="mt-10 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-black">Rate ke saath khabar bhi</h2>
        <p className="mt-2 max-w-2xl text-slate-300">Gold-Silver ETF, FD rate changes aur RBI decisions par daily Hindi guides padho.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/guides/" className="rounded-full bg-lime-300 px-5 py-2.5 font-bold text-slate-950">Daily Finance Khabar</Link>
          <Link href="/calculators/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">{CALCULATOR_COUNT_LABEL} Calculators</Link>
        </div>
      </section>
      <p className="mt-8 text-sm text-slate-500">Rates indicative hain aur samay ke saath badalte hain. Kharidne/invest karne se pehle bank/jeweller se final rate confirm karein.</p>
    </main>
  );
}
