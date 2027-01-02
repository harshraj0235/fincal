'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

export interface GuideCard {
  slug: string;
  title: string;
  desc: string;
  date: string;
  dateLabel: string;
  cat: string;
  image?: string;
  imageAlt?: string;
}

const FILTERS: [string, string][] = [
  ['sab', 'सब'],
  ['sona', 'सोना/चांदी'],
  ['da', 'DA/8th Pay'],
  ['kisan', 'PM Kisan'],
  ['bank', 'Bank/Finance'],
  ['business', 'Small Business'],
  ['anya', 'अन्य'],
];

const PAGE = 12;

export default function GuidesList({ items }: { items: GuideCard[] }) {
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
      (g) =>
        (filter === 'sab' || g.cat === filter) &&
        (!q || `${g.title} ${g.desc} ${g.slug}`.toLowerCase().includes(q)),
    );
    return [...list].sort((a, b) => sort === 'az' ? a.title.localeCompare(b.title, 'hi') : sort === 'oldest' ? +new Date(a.date || 0) - +new Date(b.date || 0) : +new Date(b.date || 0) - +new Date(a.date || 0));
  }, [items, filter, query, sort]);

  const visible = filtered.slice(0, shown);

  return (
    <section aria-label="Latest guides" className="mt-8">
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
          placeholder="Guide खोजें… जैसे sona, DA, GST"
          aria-label="Guide खोजें"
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
        सबसे नए पहले · {filtered.length} guide{filtered.length === 1 ? '' : 's'} दिख रहे हैं
      </p>

      {visible.length === 0 ? (
        <p className="mt-6 text-slate-500">इस filter में कोई guide नहीं मिला। दूसरा filter या खोज शब्द आज़माएं।</p>
      ) : (
        <ul className="mt-4 grid gap-5 md:grid-cols-2">
          {visible.map((g, i) => (
            <li key={g.slug} className="overflow-hidden rounded-2xl border bg-white shadow-sm">
              <Link href={`/guides/${g.slug}/`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.image || `/images/guides/${g.slug}.svg`} alt={g.imageAlt || g.title} width={1200} height={675} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" className="aspect-[16/9] w-full object-cover" />
              </Link>
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">{g.dateLabel} · Hindi guide</p>
                <Link href={`/guides/${g.slug}/`} className="mt-1 block text-xl font-semibold leading-snug text-blue-700 hover:underline">{g.title}</Link>
                <p className="mt-1 text-slate-600">{g.desc}</p>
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
            और guides दिखाओ ({filtered.length - shown} बचे)
          </button>
        </div>
      )}
    </section>
  );
}
