'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

// Lean tuple per scheme: [slug, title, desc, bucket].
// Tuples (not objects) keep the RSC flight payload small enough that
// /schemes/ stays under the 200KB hub budget even as schemes grow daily.
export type SchemeCard = [string, string, string, string];

const FILTERS: [string, string][] = [
  ['sab', 'सब'],
  ['kisan', 'किसान / PM Kisan'],
  ['mahila', 'महिला'],
  ['shiksha', 'शिक्षा / रोजगार'],
  ['vyapaar', 'व्यापार / MSME'],
  ['sehat', 'स्वास्थ्य / घर'],
  ['pension', 'पेंशन / बचत'],
  ['anya', 'अन्य'],
];

const PAGE = 24;

export default function SchemesList({ items }: { items: SchemeCard[] }) {
  const [filter, setFilter] = useState('sab');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [sort, setSort] = useState<'latest' | 'oldest' | 'az'>('latest');

  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get('cat');
    if (cat && FILTERS.some(([k]) => k === cat)) setFilter(cat);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter(
      ([slug, title, desc, bucket]) =>
        (filter === 'sab' || bucket === filter) &&
        (!q || `${title} ${desc} ${slug}`.toLowerCase().includes(q)),
    );
    return sort === 'az' ? [...list].sort((a, b) => a[1].localeCompare(b[1], 'hi')) : sort === 'oldest' ? [...list].reverse() : list;
  }, [items, filter, query, sort]);

  const visible = filtered.slice(0, shown);

  return (
    <section aria-label="Latest sarkari yojanaen" className="mt-8">
      <div className="sticky top-2 z-20 flex flex-wrap items-center gap-2 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur">
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => { setFilter(key); setShown(PAGE); }}
            aria-pressed={filter === key}
            className={`rounded-full px-4 py-1.5 text-[13px] font-bold transition ${
              filter === key
                ? 'bg-blue-600 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700'
            }`}
          >
            {label}
          </button>
        ))}
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
          placeholder="Yojana खोजें… जैसे PM Kisan, Ladli, pension"
          aria-label="Yojana खोजें"
          className="min-h-10 min-w-[200px] flex-1 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-base text-slate-800 outline-none focus:border-blue-500"
        />
        <select value={sort} onChange={(e) => { setSort(e.target.value as typeof sort); setShown(PAGE); }} aria-label="Sort karein" className="min-h-10 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-bold text-slate-700 outline-none focus:border-blue-500">
          <option value="latest">Sabse naye pehle</option>
          <option value="oldest">Sabse purane pehle</option>
          <option value="az">Naam A–Z</option>
        </select>
        {(filter !== 'sab' || query.trim() || sort !== 'latest') && (
          <button type="button" onClick={() => { setFilter('sab'); setQuery(''); setSort('latest'); setShown(PAGE); }} className="min-h-10 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-bold text-red-700">Filter saaf karo</button>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-500">
        सबसे नई पहले · {filtered.length} yojana{filtered.length === 1 ? '' : 'en'} दिख रही हैं
      </p>

      {visible.length === 0 ? (
        <p className="mt-6 text-slate-500">इस filter में कोई yojana नहीं मिली। दूसरा filter या खोज शब्द आज़माएं।</p>
      ) : (
        <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map(([slug, title, desc, bucket], i) => (
            <li key={slug} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg">
              <Link href={`/government-schemes/${slug}/`} aria-label={title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/schemes/${slug}.svg`} alt={title} width={1200} height={675} loading={i < 2 ? 'eager' : 'lazy'} className="aspect-video w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <span className="self-start rounded-full bg-blue-50 px-3 py-1 text-[11px] font-black uppercase tracking-wide text-blue-700">
                  {FILTERS.find(([k]) => k === bucket)?.[1] || 'Yojana'}
                </span>
                <Link href={`/government-schemes/${slug}/`} className="mt-3 block text-lg font-extrabold leading-snug text-slate-950 group-hover:text-blue-700">
                  {title}
                </Link>
                {desc && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{desc}</p>}
                <Link href={`/government-schemes/${slug}/`} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-black text-blue-700">
                  Eligibility + apply process <span aria-hidden>→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      {shown < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + PAGE)}
            className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            और yojanaen दिखाओ ({filtered.length - shown} बची)
          </button>
        </div>
      )}
    </section>
  );
}
