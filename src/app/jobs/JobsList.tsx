'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export interface JobCard {
  slug: string;
  title: string;
  org: string;
  cat: string;
  posts: string;
  qual: string;
  dateLabel: string;
}

const FILTERS: [string, string][] = [
  ['sab', 'सब नौकरी'],
  ['result', 'Result/Admit'],
  ['Banking', 'Banking'],
  ['Railway', 'Railway'],
  ['SSC', 'SSC'],
  ['UPSC', 'UPSC'],
  ['Defence', 'Defence/Police'],
  ['Teaching', 'Teaching'],
  ['PSU', 'PSU'],
  ['State PSC', 'State PSC'],
];

const PAGE = 24;

export default function JobsList({ items }: { items: JobCard[] }) {
  const [filter, setFilter] = useState('sab');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [sort, setSort] = useState<'latest' | 'oldest' | 'az'>('latest');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((j) => {
      const catOk =
        filter === 'sab' ||
        (filter === 'result'
          ? /result|admit|answer key|score ?card|hall ticket/i.test(j.title)
          : filter === 'Defence'
            ? j.cat === 'Defence' || j.cat === 'Police'
            : j.cat === filter);
      return catOk && (!q || `${j.title} ${j.org} ${j.slug}`.toLowerCase().includes(q));
    });
    return sort === 'az' ? [...list].sort((a, b) => a.title.localeCompare(b.title, 'hi')) : sort === 'oldest' ? [...list].reverse() : list;
  }, [items, filter, query, sort]);

  const visible = filtered.slice(0, shown);

  return (
    <section aria-label="Latest jobs" className="mt-10">
      <h2 className="text-2xl font-black text-slate-900">Latest job updates — सबसे नए पहले</h2>
      <div className="sticky top-2 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur">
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
          placeholder="Naukri खोजें… जैसे SSC, railway, result"
          aria-label="Naukri खोजें"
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
      <p className="mt-3 text-sm text-slate-500">{filtered.length} updates दिख रहे हैं</p>

      {visible.length === 0 ? (
        <p className="mt-6 text-slate-500">इस filter में कोई update नहीं मिला। दूसरा filter या खोज शब्द आज़माएं।</p>
      ) : (
        <ul className="mt-4 grid gap-5 md:grid-cols-2">
          {visible.map((j, i) => (
            <li key={j.slug} className="overflow-hidden rounded-3xl border bg-white shadow-sm">
              <Link href={`/jobs/${j.slug}/`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/jobs/${j.slug}/opengraph-image`} alt={j.title} width={1200} height={675} loading={i < 2 ? 'eager' : 'lazy'} className="aspect-[16/9] w-full object-cover" />
              </Link>
              <div className="p-5">
                <p className="text-xs font-bold uppercase text-blue-700">{j.cat} · {j.org} · {j.dateLabel}</p>
                <Link href={`/jobs/${j.slug}/`} className="mt-1 block text-xl font-extrabold leading-snug text-slate-900 hover:underline">{j.title}</Link>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {j.posts ? `Posts: ${j.posts} · ` : ''}{j.qual}
                </p>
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
            और नौकरी दिखाओ ({filtered.length - shown} बचे)
          </button>
        </div>
      )}
    </section>
  );
}
