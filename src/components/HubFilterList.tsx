'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

// Lean tuple: [href, title, desc, dateISO, cat, image, imageAlt]
export type HubCard = [string, string, string, string, string, string, string];

const PAGE = 24;

export default function HubFilterList({
  items,
  filters,
  heading,
  placeholder,
  loadLabel,
  unitLabel,
}: {
  items: HubCard[];
  filters: [string, string][];
  heading: string;
  placeholder: string;
  loadLabel: string;
  unitLabel: string;
}) {
  const [filter, setFilter] = useState('sab');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'latest' | 'oldest' | 'az'>('latest');
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('cat');
    const q = params.get('q');
    if (cat && filters.some(([k]) => k === cat)) setFilter(cat);
    if (q) setQuery(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter(
      ([href, title, desc, , cat]) =>
        (filter === 'sab' || cat === filter) &&
        (!q || `${title} ${desc} ${href}`.toLowerCase().includes(q)),
    );
    return [...list].sort((a, b) =>
      sort === 'az'
        ? a[1].localeCompare(b[1], 'hi')
        : sort === 'oldest'
          ? +new Date(a[3] || 0) - +new Date(b[3] || 0)
          : +new Date(b[3] || 0) - +new Date(a[3] || 0),
    );
  }, [items, filter, query, sort]);

  const visible = filtered.slice(0, shown);
  const active = filter !== 'sab' || query.trim() !== '' || sort !== 'latest';
  const todayIST = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const catLabel = (cat: string) => filters.find(([k]) => k === cat)?.[1] || unitLabel;
  const dateLabel = (iso: string) => {
    const d = new Date(iso);
    return Number.isNaN(+d)
      ? ''
      : d.toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  };
  const clear = () => { setFilter('sab'); setQuery(''); setSort('latest'); setShown(PAGE); };

  return (
    <section aria-label={heading} className="mt-10">
      <h2 className="text-2xl font-black text-slate-900">{heading}</h2>

      <div className="sticky top-2 z-20 mt-4 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filters.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => { setFilter(key); setShown(PAGE); }}
              aria-pressed={filter === key}
              className={`min-h-10 shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
                filter === key
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
            placeholder={placeholder}
            aria-label={placeholder}
            className="min-h-11 flex-1 rounded-full border border-slate-300 bg-white px-4 py-2 text-base text-slate-800 outline-none focus:border-blue-500"
          />
          <select
            value={sort}
            onChange={(e) => { setSort(e.target.value as typeof sort); setShown(PAGE); }}
            aria-label="Sort karein"
            className="min-h-11 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="latest">Sabse naye pehle</option>
            <option value="oldest">Sabse purane pehle</option>
            <option value="az">Naam A–Z</option>
          </select>
          {active && (
            <button
              type="button"
              onClick={clear}
              className="min-h-11 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700"
            >
              Filter saaf karo
            </button>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-slate-500" aria-live="polite">
        {filtered.length} {unitLabel} mile · {visible.length} dikh rahe hain
      </p>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-center">
          <p className="text-slate-600">Is filter me kuch nahi mila. Dusra filter ya khoj shabd aazmayein.</p>
          <button type="button" onClick={clear} className="mt-3 rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white">
            Sab dikhao
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2">
          {visible.map(([href, title, desc, date, cat, image, alt], i) => (
            <li key={href} className="overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg">
              <Link href={href} className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={alt || title} width={1200} height={675} loading={i < 2 ? 'eager' : 'lazy'} className="aspect-[16/9] w-full object-cover" />
                <span className="block p-5">
                  <span className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide text-blue-700">
                    {catLabel(cat)}
                    {dateLabel(date) && <span className="font-semibold normal-case tracking-normal text-slate-500">· {dateLabel(date)}</span>}
                    {date.slice(0, 10) === todayIST && (
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-black text-green-800">AAJ</span>
                    )}
                  </span>
                  <span className="mt-2 block text-lg font-extrabold leading-snug text-slate-900">{title}</span>
                  {desc && <span className="mt-2 line-clamp-3 block text-base leading-relaxed text-slate-600">{desc}</span>}
                  <span className="mt-3 block font-bold text-blue-700">Padho →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {shown < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + PAGE)}
            className="min-h-11 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            {loadLabel} ({filtered.length - shown} bache)
          </button>
        </div>
      )}
    </section>
  );
}
