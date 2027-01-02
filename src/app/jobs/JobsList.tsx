'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { JobKind } from '@/lib/jobKind';

export interface JobCard {
  slug: string;
  title: string;
  org: string;
  cat: string;
  kind: JobKind;
  posts: string;
  qual: string;
  dateLabel: string;
  lastDate: string;
  isNew?: boolean;
}

const FILTERS: [string, string][] = [
  ['sab', 'सब अपडेट'],
  ['latest', 'Latest Jobs'],
  ['result', 'Result'],
  ['admit', 'Admit Card'],
  ['answer', 'Answer Key'],
  ['Banking', 'Banking'],
  ['Railway', 'Railway'],
  ['SSC', 'SSC'],
  ['UPSC', 'UPSC'],
  ['Defence', 'Defence/Police'],
  ['Teaching', 'Teaching'],
  ['PSU', 'PSU'],
  ['State PSC', 'State PSC'],
];

const KIND_BADGE: Record<JobKind, string> = {
  result: 'bg-emerald-100 text-emerald-800',
  admit: 'bg-orange-100 text-orange-800',
  latest: 'bg-blue-100 text-blue-800',
  answer: 'bg-purple-100 text-purple-800',
};
const KIND_LABEL: Record<JobKind, string> = {
  result: 'Result', admit: 'Admit Card', latest: 'Latest Job', answer: 'Answer Key',
};

const PAGE = 30;

export default function JobsList({ items }: { items: JobCard[] }) {
  const [filter, setFilter] = useState('sab');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);
  const [sort, setSort] = useState<'latest' | 'oldest' | 'az'>('latest');
  const [dept, setDept] = useState('sab');
  const [qual, setQual] = useState('sab');
  const depts = useMemo(() => [...new Set(items.map((j) => j.org).filter(Boolean))].sort(), [items]);
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get('filter');
    if (f && FILTERS.some(([k]) => k === f)) setFilter(f);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((j) => {
      const catOk =
        filter === 'sab' ||
        (['latest', 'result', 'admit', 'answer'].includes(filter)
          ? j.kind === filter
          : filter === 'Defence'
            ? j.cat === 'Defence' || j.cat === 'Police'
            : j.cat === filter);
      const deptOk = dept === 'sab' || j.org === dept;
      const qualOk = qual === 'sab' || j.qual.toLowerCase().includes(qual);
      return catOk && deptOk && qualOk && (!q || `${j.title} ${j.org} ${j.slug}`.toLowerCase().includes(q));
    });
    return sort === 'az' ? [...list].sort((a, b) => a.title.localeCompare(b.title, 'hi')) : sort === 'oldest' ? [...list].reverse() : list;
  }, [items, filter, query, sort, dept, qual]);

  const visible = filtered.slice(0, shown);

  return (
    <section id="all-updates" aria-label="Latest jobs" className="mt-10 scroll-mt-4">
      <h2 className="text-2xl font-black text-slate-900">सभी अपडेट — सबसे नए पहले</h2>
      <div className="sticky top-2 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-sm backdrop-blur">
        {FILTERS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => { setFilter(key); setShown(PAGE); }}
            aria-pressed={filter === key}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-bold transition ${
              filter === key
                ? 'bg-blue-800 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-800'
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
          className="min-h-10 min-w-[200px] flex-1 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-base text-slate-800 outline-none focus:border-blue-600"
        />
        <select value={sort} onChange={(e) => { setSort(e.target.value as typeof sort); setShown(PAGE); }} aria-label="Sort karein" className="min-h-10 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-bold text-slate-700 outline-none focus:border-blue-600">
          <option value="latest">Sabse naye pehle</option>
          <option value="oldest">Sabse purane pehle</option>
          <option value="az">Naam A–Z</option>
        </select>
        <select value={dept} onChange={(e) => { setDept(e.target.value); setShown(PAGE); }} aria-label="Department chunein" className="min-h-10 max-w-[220px] rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-bold text-slate-700 outline-none focus:border-blue-600">
          <option value="sab">Sab Department</option>
          {depts.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={qual} onChange={(e) => { setQual(e.target.value); setShown(PAGE); }} aria-label="Qualification chunein" className="min-h-10 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-bold text-slate-700 outline-none focus:border-blue-600">
          <option value="sab">Sab Qualification</option>
          <option value="10th">10th Pass</option>
          <option value="12th">12th Pass</option>
          <option value="bachelor">Graduate</option>
          <option value="master">Post Graduate</option>
          <option value="b.tech">B.Tech / Engineering</option>
          <option value="diploma">Diploma</option>
        </select>
        {(filter !== 'sab' || query.trim() || sort !== 'latest' || dept !== 'sab' || qual !== 'sab') && (
          <button type="button" onClick={() => { setFilter('sab'); setQuery(''); setSort('latest'); setDept('sab'); setQual('sab'); setShown(PAGE); }} className="min-h-10 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-bold text-red-700">Filter saaf karo</button>
        )}
      </div>
      <p className="mt-3 text-sm text-slate-500">{filtered.length} updates दिख रहे हैं</p>

      {visible.length === 0 ? (
        <p className="mt-6 text-slate-500">इस filter में कोई update नहीं मिला। दूसरा filter या खोज शब्द आज़माएं।</p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-300 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-blue-800 text-white">
                <th className="px-3 py-2.5 font-bold">तारीख़</th>
                <th className="px-3 py-2.5 font-bold">अपडेट</th>
                <th className="hidden px-3 py-2.5 font-bold sm:table-cell">पद / योग्यता</th>
                <th className="hidden px-3 py-2.5 font-bold md:table-cell">Last Date</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((j) => (
                <tr key={j.slug} className="border-t border-slate-200 align-top odd:bg-slate-50 hover:bg-blue-50">
                  <td className="whitespace-nowrap px-3 py-2.5 font-semibold text-slate-600">{j.dateLabel}</td>
                  <td className="px-3 py-2.5">
                    <span className={`mr-2 inline-block rounded px-1.5 py-0.5 text-[11px] font-black uppercase ${KIND_BADGE[j.kind]}`}>{KIND_LABEL[j.kind]}</span>
                    <Link href={`/jobs/${j.slug}/`} className="font-bold leading-snug text-blue-900 hover:underline">{j.title}</Link>
                    {j.isNew && <span className="ml-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-black uppercase text-white">New</span>}
                    <span className="mt-0.5 block text-xs font-semibold text-slate-500">{j.cat}{j.org ? ` · ${j.org}` : ''}{j.lastDate ? <span className="text-red-700 md:hidden"> · Last Date: {j.lastDate}</span> : null}</span>
                  </td>
                  <td className="hidden px-3 py-2.5 text-slate-700 sm:table-cell">{j.posts ? <span className="font-bold">{j.posts} पद</span> : null}{j.posts && j.qual ? ' · ' : ''}{j.qual}</td>
                  <td className="hidden whitespace-nowrap px-3 py-2.5 font-bold text-red-700 md:table-cell">{j.lastDate || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {shown < filtered.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShown((s) => s + PAGE)}
            className="rounded-full bg-blue-800 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-900"
          >
            और अपडेट दिखाओ ({filtered.length - shown} बचे)
          </button>
        </div>
      )}
    </section>
  );
}
