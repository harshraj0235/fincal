import type { Metadata } from 'next';
import Link from 'next/link';
import { governmentSchemes, schemeCategories } from '@/data/governmentSchemesData';
import SchemesList, { type SchemeCard } from './SchemesList';

export const metadata: Metadata = {
  title: 'Sarkari Yojana 2027 — Govt Schemes, Eligibility, Apply Kaise Karein',
  description: 'PM-Kisan, Ayushman Bharat, Sukanya Samriddhi, Ladli Behna aur sabhi badi sarkari yojanaon ki jaankari Hindi me — eligibility, benefits, documents aur official apply link ke saath.',
  alternates: { canonical: 'https://moneycal.in/schemes/' },
  keywords: 'sarkari yojana, government schemes 2027, PM Kisan, Ayushman Bharat, सरकारी योजना, yojana eligibility, sarkari yojana apply kaise karein',
};

const FAQS = [
  {
    q: 'Mere liye kaunsi sarkari yojana hai, kaise pata karun?',
    a: 'MoneyCal ke Schemes Finder me apni umar, kaam aur parivaar ki jaankari bharo — kisan, mahila, student, buzurg ya chhota vyapaar, har category ki woh yojanaen dikhengi jinke liye aap eligible ho sakte hain.',
  },
  {
    q: 'Sarkari yojana me apply karne ke liye kaun se documents lagte hain?',
    a: 'Zyadatar yojanaon me Aadhaar card, bank passbook (IFSC ke saath), ration card aur mobile number lagta hai. Kuch yojanaon me aay praman patra, jaati praman patra ya zameen ke kagaz bhi chahiye hote hain — har yojana page par documents ki poori list di hai.',
  },
  {
    q: 'Kya sarkari yojana me apply karna free hai?',
    a: 'Haan, sarkari yojanaon ka aavedan official website ya CSC par muft hota hai. Agar koi vyakti paisa maange to savdhaan rahein — hamesha official portal se hi apply karein.',
  },
  {
    q: 'PM-Kisan ka paisa kab aata hai?',
    a: 'PM-Kisan Samman Nidhi me ₹6,000 saal bhar me 3 kishton (₹2,000 har 4 mahine) me seedha bank account me aata hai. Kisht ki sthiti pmkisan.gov.in par check ki ja sakti hai.',
  },
];

const QUESTIONS = [
  'PM Kisan ki kist kab aayegi',
  'Ayushman card kaise banwayein',
  'Ladli Behna yojana me form kaise bharein',
  'Sukanya Samriddhi me kitna paisa milega',
  'Buzurgon ke liye pension yojana',
  'Student scholarship kaise milegi',
];

// Filter-chip bucket from the scheme's stored category (26 raw values -> 7 chips).
function bucket(category: string): string {
  const c = category.toLowerCase();
  if (/kisan|agriculture|livestock|fisheries/.test(c)) return 'kisan';
  if (/women|girl|maternity/.test(c)) return 'mahila';
  if (/education|youth|employment|skills/.test(c)) return 'shiksha';
  if (/business|msme|loan/.test(c)) return 'vyapaar';
  if (/health|housing|urban|rural/.test(c)) return 'sehat';
  if (/pension|senior|savings|financial/.test(c)) return 'pension';
  return 'anya';
}

export default function SchemesPage() {
  const all = governmentSchemes as Array<{
    id?: string; slug: string; title: string; titleHindi?: string; excerpt?: string; excerptHindi?: string;
    category?: string; categoryHindi?: string; status?: string; benefits?: string[]; lastUpdated?: string;
  }>;
  // Latest first, lean tuples only: the client renders 24 cards + "aur dikhao",
  // so hub HTML stays <200KB however many schemes are added (guides/jobs pattern).
  const schemes: SchemeCard[] = all
    .filter((s) => s.slug && s.status !== 'past')
    .sort((a, b) => (b.lastUpdated || '').localeCompare(a.lastUpdated || '') || (Number(b.id) || 0) - (Number(a.id) || 0))
    .map((s) => [
      s.slug,
      (s.titleHindi || s.title).slice(0, 80),
      (s.excerptHindi || s.excerpt || '').slice(0, 45),
      bucket(s.category || ''),
    ]);
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {/* C2 hero */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="text-xs font-black uppercase tracking-widest text-sky-300">MoneyCal · Sarkari Yojana</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Sarkari Yojana — eligibility, fayda aur apply kaise karein
          </h1>
          <p className="mt-4 max-w-3xl leading-relaxed text-blue-100">
            Kisan, mahila, student, buzurg ya chhota vyapaar — har category ki yojana yahan milegi:
            kaun eligible hai, kitna fayda milega, kaun se documents lagenge aur apply kahan karna hai.
            Sab jaankari official sources par based hai, bina login, bilkul muft.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/schemes-finder/" className="rounded-full bg-white px-6 py-3 font-black text-blue-800 shadow hover:bg-blue-50">
              Mere liye yojana dhundho →
            </Link>
            <Link href="/government-schemes/" className="rounded-full border border-white/40 px-6 py-3 font-bold text-white hover:bg-white/10">
              Sabhi {all.length} schemes ki list
            </Link>
            <Link href="/jobs/" className="rounded-full border border-white/40 px-6 py-3 font-bold text-white hover:bg-white/10">
              Sarkari Naukri
            </Link>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4 text-center sm:text-left">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-sky-300">Schemes</dt>
              <dd className="mt-1 text-2xl font-black">{all.length}+</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-sky-300">Categories</dt>
              <dd className="mt-1 text-2xl font-black">{schemeCategories.length}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-sky-300">Login / Fees</dt>
              <dd className="mt-1 text-2xl font-black">Nahi</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* Latest-first list: filter chips + search, 24 cards + aur dikhao */}
        <h2 className="text-2xl font-black text-slate-950">Sabse nayi yojanaen — category chuno ya search karo</h2>
        <SchemesList items={schemes} />

        {/* Long-tail questions */}
        <h2 className="mt-12 text-xl font-black text-slate-950">Log ye bhi poochte hain</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {QUESTIONS.map((q) => (
            <Link
              key={q}
              href={`/government-schemes/?q=${encodeURIComponent(q)}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-700"
            >
              {q}?
            </Link>
          ))}
        </div>

        {/* Cross links */}
        <section className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            { href: '/calculators/ppf-calculator/', title: 'PPF Calculator', text: 'Sukanya / PPF me kitna banega, hisaab lagao' },
            { href: '/rates/', title: 'Aaj ke Rates', text: 'PPF, FD, sona-chandi ke taaza bhav' },
            { href: '/jobs/', title: 'Sarkari Naukri', text: 'Latest sarkari job notifications + salary' },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-blue-50">
              <span className="font-black text-slate-950">{c.title} →</span>
              <span className="mt-1 block text-sm text-slate-600">{c.text}</span>
            </Link>
          ))}
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="text-2xl font-black text-slate-950">Aksar poochhe jaane wale sawal</h2>
          <div className="mt-5 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-extrabold text-slate-900 marker:text-blue-600">{f.q}</summary>
                <p className="mt-2 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Disclaimer: Yojana ke niyam aur last date badal sakte hain. Apply karne se pehle official website par eligibility verify karein. MoneyCal koi sarkari website nahi hai.
        </p>
      </div>
    </main>
  );
}
