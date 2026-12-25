import type { Metadata } from 'next';
import Link from 'next/link';
import { jobs } from '@/data/jobs';

export const metadata: Metadata = {
  title: 'Sarkari Naukri 2026 — Latest Govt Jobs, Last Date, Eligibility | MoneyCal Jobs',
  description: 'Daily sarkari job updates: SSC, Banking, Railway, UPSC, Defence aur State PSC vacancies — total posts, eligibility, age limit, salary, application fee, last date aur official apply link, Hindi me simple language me.',
  alternates: { canonical: 'https://moneycal.in/jobs/' },
  keywords: 'sarkari naukri, sarkari result, latest govt jobs 2026, SSC vacancy, banking jobs, railway bharti, सरकारी नौकरी',
};

const CATEGORIES = [
  { name: 'SSC Jobs', hindi: 'SSC भर्ती', desc: 'CGL, CHSL, MTS, GD Constable, Stenographer' },
  { name: 'Banking Jobs', hindi: 'बैंक नौकरी', desc: 'IBPS PO/Clerk, SBI PO/Clerk, RBI Assistant' },
  { name: 'Railway Jobs', hindi: 'रेलवे भर्ती', desc: 'RRB NTPC, Group D, ALP, Technician' },
  { name: 'UPSC & State PSC', hindi: 'UPSC / राज्य PSC', desc: 'IAS, IPS, PCS, state civil services' },
  { name: 'Defence Jobs', hindi: 'रक्षा भर्ती', desc: 'Army, Navy, Air Force, Agniveer, Police' },
  { name: 'Teaching Jobs', hindi: 'शिक्षक भर्ती', desc: 'CTET, TET, KVS, NVS, assistant professor' },
];

const FAQS = [
  { q: 'Sarkari naukri ki last date kaise check karein?', a: 'Har job post me important dates table hota hai — application start, last date aur exam date. Apply karne se pehle official notification PDF zaroor padhein, kyunki dates kabhi-kabhi extend hoti hain.' },
  { q: 'Government job ke liye salary kitni milti hai?', a: 'Salary post aur pay level par depend karti hai. Har job post me pay scale diya hota hai; in-hand salary estimate karne ke liye MoneyCal ka salary/CTC calculator use karein — DA, HRA aur deductions ke saath.' },
  { q: 'Kya MoneyCal par apply kar sakte hain?', a: 'Nahi. MoneyCal sirf information deta hai. Apply hamesha official website ke link se karein jo har post me diya hota hai. Koi bhi website jo naukri ke naam par paise mange, usse savdhaan rahein.' },
];

export default function JobsPage() {
  const faqSchema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <p className="text-xs font-black uppercase tracking-widest text-red-600">MoneyCal Jobs · Paisa + Naukri</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Sarkari Naukri — Latest Govt Jobs</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        SSC, Banking, Railway, UPSC, Defence aur State PSC ki nayi bhartiyan — total posts, eligibility,
        age limit, salary, fees aur last date ke saath. Har post official notification par based hota hai,
        aur salary samajhne ke liye saath me calculator bhi milta hai.
      </p>

      <section aria-label="Job categories" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <div key={c.name} className="rounded-3xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-extrabold text-slate-900">{c.name}</h2>
            <p className="text-sm font-semibold text-blue-700">{c.hindi}</p>
            <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
          </div>
        ))}
      </section>

      <section aria-label="Latest jobs" className="mt-10">
        <h2 className="text-2xl font-black text-slate-900">Latest job updates</h2>
        {jobs.length === 0 ? (
          <p className="mt-4 rounded-3xl border bg-amber-50 p-5 text-slate-700">
            Daily job updates yahan publish honge — official notifications check karke. Tab tak apni
            taiyaari ke liye <Link href="/calculators/ctc-calculator/" className="font-bold text-blue-700 underline">salary calculator</Link> aur{' '}
            <Link href="/guides/" className="font-bold text-blue-700 underline">8th Pay Commission guide</Link> dekhein.
          </p>
        ) : (
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {jobs.map((j) => (
              <li key={j.slug} className="overflow-hidden rounded-3xl border bg-white shadow-sm">
                {j.image && (
                  <Link href={`/jobs/${j.slug}/`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={j.image} alt={j.image_alt || j.title} width={1200} height={675} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  </Link>
                )}
                <div className="p-5">
                  <p className="text-xs font-bold uppercase text-blue-700">{j.category} · {j.organisation}</p>
                  <Link href={`/jobs/${j.slug}/`} className="mt-1 block text-xl font-extrabold leading-snug text-slate-900 hover:underline">{j.title}</Link>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{j.meta_description}</p>
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    {j.total_posts ? `Posts: ${j.total_posts} · ` : ''}{j.qualification}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-label="Salary tools" className="mt-10 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-black">Naukri ke saath salary bhi samjho</h2>
        <p className="mt-2 max-w-2xl text-slate-300">Pay level dekh kar confuse mat ho — in-hand salary, DA, gratuity aur pension ka hisaab yahan lagao.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/calculators/ctc-calculator/" className="rounded-full bg-lime-300 px-5 py-2.5 font-bold text-slate-950">Salary Calculator</Link>
          <Link href="/calculators/gratuity-calculator/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Gratuity Calculator</Link>
          <Link href="/calculators/nps-calculator/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">NPS Calculator</Link>
          <Link href="/schemes/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Govt Schemes</Link>
        </div>
      </section>

      <section aria-label="FAQ" className="mt-10">
        <h2 className="text-2xl font-black text-slate-900">Aksar poochhe jaane wale sawaal</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-3xl border bg-white p-5">
              <h3 className="font-extrabold text-slate-900">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-slate-600">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">Disclaimer: Job information official notifications par based hai, lekin apply karne se pehle official website par details verify zaroor karein. MoneyCal koi recruitment agency nahi hai.</p>
      </section>
    </main>
  );
}
