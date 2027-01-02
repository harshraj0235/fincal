import type { Metadata } from 'next';
import Link from 'next/link';
import { jobs } from '@/data/jobs';
import JobsList, { type JobCard } from './JobsList';
import { JOB_KINDS, jobKind, lastDateOf } from '@/lib/jobKind';

// Title ≤60 chars with the layout's " | MoneyCal.in" suffix; description ≤160.
const TITLE = 'Sarkari Naukri 2027 — Govt Jobs, Last Date';
const DESCRIPTION = 'SSC, Banking, Railway, UPSC aur Defence vacancies — posts, eligibility, age limit, salary, fees, last date aur official apply link, Hindi me.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: 'https://moneycal.in/jobs/' },
  keywords: 'sarkari naukri, sarkari result, latest govt jobs 2027, SSC vacancy, banking jobs, railway bharti, सरकारी नौकरी',
};

const CATEGORIES: { name: string; hindi: string; desc: string; filter: string }[] = [
  { name: 'SSC Jobs', hindi: 'SSC भर्ती', desc: 'CGL, CHSL, MTS, GD Constable, Stenographer', filter: 'SSC' },
  { name: 'Banking Jobs', hindi: 'बैंक नौकरी', desc: 'IBPS PO/Clerk, SBI PO/Clerk, RBI Assistant', filter: 'Banking' },
  { name: 'Railway Jobs', hindi: 'रेलवे भर्ती', desc: 'RRB NTPC, Group D, ALP, Technician', filter: 'Railway' },
  { name: 'UPSC & State PSC', hindi: 'UPSC / राज्य PSC', desc: 'IAS, IPS, PCS, state civil services', filter: 'UPSC' },
  { name: 'Defence Jobs', hindi: 'रक्षा भर्ती', desc: 'Army, Navy, Air Force, Agniveer, Police', filter: 'Defence' },
  { name: 'Teaching Jobs', hindi: 'शिक्षक भर्ती', desc: 'CTET, TET, KVS, NVS, assistant professor', filter: 'Teaching' },
];

const FAQS = [
  { q: 'Sarkari naukri ki last date kaise check karein?', a: 'Har job post me important dates table hota hai — application start, last date aur exam date. Apply karne se pehle official notification PDF zaroor padhein, kyunki dates kabhi-kabhi extend hoti hain.' },
  { q: 'Government job ke liye salary kitni milti hai?', a: 'Salary post aur pay level par depend karti hai. Har job post me pay scale diya hota hai; in-hand salary estimate karne ke liye MoneyCal ka salary/CTC calculator use karein — DA, HRA aur deductions ke saath.' },
  { q: 'Kya MoneyCal par apply kar sakte hain?', a: 'Nahi. MoneyCal sirf information deta hai. Apply hamesha official website ke link se karein jo har post me diya hota hai. Koi bhi website jo naukri ke naam par paise mange, usse savdhaan rahein.' },
];

const jobCards: JobCard[] = jobs.map((j) => ({
  slug: j.slug,
  title: j.title.slice(0, 110),
  org: (j.organisation || '').slice(0, 40),
  cat: j.category || 'Other',
  kind: jobKind(j.title),
  posts: j.total_posts ? String(j.total_posts) : '',
  qual: (j.qualification || '').slice(0, 60),
  dateLabel: new Date(j.published_at).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short' }),
  lastDate: lastDateOf(j.important_dates),
  isNew: Date.now() - new Date(j.published_at).getTime() < 3 * 24 * 3600 * 1000,
}));

const kindBoxes = JOB_KINDS.map((k) => ({
  ...k,
  items: jobCards.filter((j) => j.kind === k.key).slice(0, 15),
}));
// Screenshot-style order: Results | Latest Jobs, then Admit Card | Answer Key
const orderedBoxes = ['result','latest','admit','answer'].map((k)=>kindBoxes.find((b)=>b.key===k)!).filter(Boolean);
const shortcutColors = ['bg-red-700','bg-orange-600','bg-fuchsia-700','bg-green-700','bg-blue-700','bg-rose-900'];
const shortcuts = jobCards.slice(0,6);
const kindCounts = JOB_KINDS.map((k) => ({ ...k, count: jobCards.filter((j) => j.kind === k.key).length }));
const closingSoon = jobCards
  .map((j) => ({ ...j, ts: Date.parse(j.lastDate) }))
  .filter((j) => !Number.isNaN(j.ts) && j.ts >= Date.now() - 24 * 3600 * 1000)
  .sort((a, b) => a.ts - b.ts)
  .slice(0, 6);

export default function JobsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: TITLE,
        description: DESCRIPTION,
        url: 'https://moneycal.in/jobs/',
        inLanguage: 'hi-IN',
        isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: jobs.length,
          itemListElement: jobs.slice(0, 20).map((j, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: j.title,
            url: `https://moneycal.in/jobs/${j.slug}/`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
          { '@type': 'ListItem', position: 2, name: 'Sarkari Naukri', item: 'https://moneycal.in/jobs/' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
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

      <nav aria-label="Job categories quick links" className="mt-5 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-red-700 px-3 py-1.5 text-sm font-black text-white">{jobs.length} Updates</span>
        {kindCounts.map((k) => (
          <Link key={k.key} href={`/jobs/?filter=${k.key}#all-updates`} className="rounded-full border-2 border-blue-800 bg-white px-3 py-1.5 text-sm font-black text-blue-900 hover:bg-blue-50">{k.label} ({k.count})</Link>
        ))}
        <Link href="/schemes/" className="rounded-full border-2 border-emerald-700 bg-white px-3 py-1.5 text-sm font-black text-emerald-800 hover:bg-emerald-50">Sarkari Yojana</Link>
      </nav>

      {closingSoon.length > 0 && (
        <section aria-label="Closing soon jobs" className="mt-5 overflow-hidden border-2 border-red-700 bg-red-50">
          <h2 className="bg-red-700 px-4 py-2 text-center text-lg font-black text-white">⏰ Last Date Nazdeek Hai — Pehle Ye Form Bharo</h2>
          <ul className="grid gap-x-6 gap-y-1.5 px-5 py-3 text-[15px] sm:grid-cols-2">
            {closingSoon.map((j) => (
              <li key={j.slug} className="leading-snug">
                <Link href={`/jobs/${j.slug}/`} className="font-bold text-blue-900 hover:underline">{j.title}</Link>
                <span className="block text-xs font-black text-red-700">Last Date: {j.lastDate}{j.posts ? ` · ${j.posts} Posts` : ''}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="mt-6 text-center text-xl font-black text-blue-800 underline">MoneyCal Top Updates</h2>
      <nav aria-label="Top job updates" className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {shortcuts.map((j,i)=>(
          <Link key={j.slug} href={`/jobs/${j.slug}/`} className={`${shortcutColors[i%shortcutColors.length]} flex min-h-16 items-center justify-center rounded-md px-2 py-2 text-center text-[13px] font-black leading-tight text-white hover:brightness-110`}>
            <span>{j.title}{j.posts ? ` (${j.posts} Posts)` : ''}</span>
          </Link>
        ))}
      </nav>

      <section aria-label="Result, Latest Jobs, Admit Card, Answer Key" className="mt-5 grid gap-3 md:grid-cols-2">
        {orderedBoxes.map((b) => (
          <div key={b.key} id={b.key} className="overflow-hidden border-2 border-slate-800 bg-white">
            <h2 className={`${b.head} px-4 py-2 text-center text-lg font-black text-white`}>{b.label} <span className="text-sm font-bold">({b.hindi})</span></h2>
            {b.items.length ? (
              <ul className="list-disc space-y-1 py-3 pl-8 pr-3 text-[15px]">
                {b.items.map((j) => (
                  <li key={j.slug} className="leading-snug">
                    <Link href={`/jobs/${j.slug}/`} className="font-bold text-blue-900 hover:underline">{j.title}</Link>
                    <span className="ml-1 text-xs font-bold text-slate-500">{j.dateLabel}</span>
                    {j.isNew && <span className="ml-1 rounded bg-red-600 px-1 py-0.5 text-[10px] font-black uppercase text-white">New</span>}
                    {j.lastDate && <span className="block text-xs font-bold text-red-700">Last Date: {j.lastDate}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-5 text-sm text-slate-600">अभी कोई {b.hindi} अपडेट नहीं है। Official घोषणा आते ही यहाँ सबसे पहले दिखेगा।</p>
            )}
            <Link href={`/jobs/?filter=${b.key}#all-updates`} className="block border-t border-slate-200 bg-slate-50 px-4 py-2 text-center text-sm font-black text-blue-800 hover:underline">View All {b.label} →</Link>
          </div>
        ))}
      </section>

      <section aria-label="Job categories" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link key={c.name} href={`/jobs/?filter=${c.filter}#all-updates`} className="rounded-3xl border bg-white p-5 shadow-sm transition hover:border-blue-600 hover:shadow">
            <h2 className="text-lg font-extrabold text-slate-900">{c.name}</h2>
            <p className="text-sm font-semibold text-blue-700">{c.hindi}</p>
            <p className="mt-1 text-sm text-slate-600">{c.desc}</p>
            <p className="mt-2 text-sm font-black text-blue-800">Updates dekho →</p>
          </Link>
        ))}
      </section>

      {jobs.length === 0 ? (
        <p className="mt-10 rounded-3xl border bg-amber-50 p-5 text-slate-700">
          Daily job updates yahan publish honge — official notifications check karke. Tab tak apni
          taiyaari ke liye <Link href="/calculators/ctc-calculator/" className="font-bold text-blue-700 underline">salary calculator</Link> aur{' '}
          <Link href="/guides/" className="font-bold text-blue-700 underline">8th Pay Commission guide</Link> dekhein.
        </p>
      ) : (
        <JobsList items={jobCards} />
      )}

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
