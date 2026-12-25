import type { Metadata } from 'next';
import Link from 'next/link';
import { governmentSchemes } from '@/data/governmentSchemesData';

export const metadata: Metadata = {
  title: 'Sarkari Yojana 2026 — Govt Schemes, Eligibility, Apply Kaise Karein | MoneyCal',
  description: 'PM-Kisan, Ayushman Bharat, Sukanya Samriddhi, Ladli Behna aur sabhi badi sarkari yojanaon ki jaankari Hindi me — eligibility, benefits, documents aur official apply link ke saath.',
  alternates: { canonical: 'https://moneycal.in/schemes/' },
  keywords: 'sarkari yojana, government schemes 2026, PM Kisan, Ayushman Bharat, सरकारी योजना',
};

export default function SchemesPage() {
  const schemes = (governmentSchemes as Array<{ slug: string; title: string; titleHindi?: string; excerpt?: string; category?: string; status?: string }>)
    .filter((s) => s.slug && s.status !== 'past')
    .slice(0, 60);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs font-black uppercase tracking-widest text-red-600">MoneyCal Schemes</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Sarkari Yojana — Govt Schemes</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        Kisan, mahila, student, buzurg ya chhota vyapaar — har category ki yojana yahan milegi:
        kaun eligible hai, kitna fayda milega, kaun se documents lagenge aur apply kahan karna hai.
        Sab jaankari official sources par based hai.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/schemes-finder/" className="rounded-full bg-blue-700 px-5 py-2.5 font-bold text-white">Mere liye yojana dhundho →</Link>
        <Link href="/government-schemes/" className="rounded-full border border-slate-300 px-5 py-2.5 font-bold text-slate-800">Sabhi schemes ki list</Link>
        <Link href="/jobs/" className="rounded-full border border-slate-300 px-5 py-2.5 font-bold text-slate-800">Sarkari Naukri</Link>
      </div>
      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {schemes.map((s) => (
          <li key={s.slug} className="rounded-3xl border bg-white p-5 shadow-sm">
            <p className="text-xs font-bold uppercase text-blue-700">{s.category}</p>
            <Link href={`/government-schemes/${s.slug}/`} className="mt-1 block text-lg font-extrabold leading-snug text-slate-900 hover:underline">
              {s.titleHindi || s.title}
            </Link>
            {s.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{s.excerpt}</p>}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-slate-500">Disclaimer: Yojana ke niyam badal sakte hain. Apply karne se pehle official website par eligibility verify karein.</p>
    </main>
  );
}
