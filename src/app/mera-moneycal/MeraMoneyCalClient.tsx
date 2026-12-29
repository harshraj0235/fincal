'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CURRENT_DA_PERCENT,
  CURRENT_DA_EFFECTIVE,
  ESTIMATE_DA_PERCENT,
  PAY_LEVELS,
  daAmount,
  inr,
} from '@/lib/daInfo';

export interface MiniJob {
  slug: string;
  title: string;
  category: string;
  organisation: string;
}

interface Profile {
  basicPay: string;
  level: string;
  city: string; // gold-rate city slug, e.g. gold-rate-delhi-today
  cityName: string;
  interest: string; // job category or 'Sab'
}

const STORAGE_KEY = 'mera-moneycal-profile-v1';

const CITIES: { name: string; slug: string }[] = [
  ['Delhi', 'gold-rate-delhi-today'], ['Mumbai', 'gold-rate-mumbai-today'],
  ['Bangalore', 'gold-rate-bangalore-today'], ['Chennai', 'gold-rate-chennai-today'],
  ['Hyderabad', 'gold-rate-hyderabad-today'], ['Ahmedabad', 'gold-rate-ahmedabad-today'],
  ['Kolkata', 'gold-rate-kolkata-today'], ['Pune', 'gold-rate-pune-today'],
  ['Jaipur', 'gold-rate-jaipur-today'], ['Lucknow', 'gold-rate-lucknow-today'],
  ['Surat', 'gold-rate-surat-today'], ['Patna', 'gold-rate-patna-today'],
  ['Nagpur', 'gold-rate-nagpur-today'], ['Indore', 'gold-rate-indore-today'],
  ['Thane', 'gold-rate-thane-today'], ['Bhopal', 'gold-rate-bhopal-today'],
  ['Visakhapatnam', 'gold-rate-visakhapatnam-today'], ['Kanpur', 'gold-rate-kanpur-today'],
  ['Vadodara', 'gold-rate-vadodara-today'], ['Ludhiana', 'gold-rate-ludhiana-today'],
].map(([name, slug]) => ({ name, slug }));

const INTERESTS = ['Sab', 'SSC', 'Banking', 'Railway', 'UPSC', 'Defence', 'Teaching', 'State PSC', 'PSU', 'Other'];

const EMPTY: Profile = { basicPay: '', level: '', city: '', cityName: '', interest: 'Sab' };

export default function MeraMoneyCalClient({ jobs }: { jobs: MiniJob[] }) {
  const [profile, setProfile] = useState<Profile>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [savedTick, setSavedTick] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProfile({ ...EMPTY, ...JSON.parse(raw) });
    } catch { /* private mode etc. — page still works without saving */ }
    setLoaded(true);
  }, []);

  const update = (patch: Partial<Profile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        setSavedTick(true);
        window.setTimeout(() => setSavedTick(false), 1600);
      } catch { /* ignore */ }
      return next;
    });
  };

  const basic = parseInt(profile.basicPay.replace(/[^0-9]/g, ''), 10) || 0;
  const daNow = basic ? daAmount(basic) : 0;
  const daEstimate = basic ? daAmount(basic, ESTIMATE_DA_PERCENT) : 0;
  const monthlyGain = daEstimate - daNow;

  const myJobs = useMemo(() => {
    const pool = profile.interest === 'Sab' ? jobs : jobs.filter((j) => j.category === profile.interest);
    return (pool.length ? pool : jobs).slice(0, 5);
  }, [jobs, profile.interest]);

  const inputCls =
    'w-full rounded-xl border border-blue-200 bg-white px-3 py-2.5 text-base font-semibold text-slate-900 outline-none focus:border-blue-600';
  const labelCls = 'mb-1 block text-sm font-bold text-[#0a2540]';

  return (
    <div className="mx-auto max-w-5xl px-4 pb-14">
      {/* ── Profile form ── */}
      <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="Apni jaankari bharein">
        <h2 className="text-xl font-black text-slate-950">अपनी जानकारी भरें — एक बार</h2>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          Login nahi chahiye. Ye jaankari sirf aapke phone/browser me save hoti hai,
          humare paas nahi jaati. Agli baar page kholenge to aapka hisaab taiyaar milega.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="mm-level">Pay Level (sarkari karmchari ke liye)</label>
            <select
              id="mm-level"
              className={inputCls}
              value={profile.level}
              onChange={(e) => {
                const lvl = PAY_LEVELS.find((p) => p.level === e.target.value);
                update({
                  level: e.target.value,
                  ...(lvl && !profile.basicPay ? { basicPay: String(lvl.entryBasic) } : {}),
                });
              }}
            >
              <option value="">Level chunein…</option>
              {PAY_LEVELS.map((p) => (
                <option key={p.level} value={p.level}>
                  {p.level} — shuruaati basic {inr(p.entryBasic)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="mm-basic">Aapki Basic Pay (₹ / mahina)</label>
            <input
              id="mm-basic"
              className={inputCls}
              inputMode="numeric"
              placeholder="jaise 35400"
              value={profile.basicPay}
              onChange={(e) => update({ basicPay: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="mm-city">Aapka Shahar (sone ke bhav ke liye)</label>
            <select
              id="mm-city"
              className={inputCls}
              value={profile.city}
              onChange={(e) => {
                const c = CITIES.find((x) => x.slug === e.target.value);
                update({ city: e.target.value, cityName: c ? c.name : '' });
              }}
            >
              <option value="">Shahar chunein…</option>
              {CITIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="mm-interest">Sarkari Naukri me Ruchi</label>
            <select
              id="mm-interest"
              className={inputCls}
              value={profile.interest}
              onChange={(e) => update({ interest: e.target.value })}
            >
              {INTERESTS.map((i) => (
                <option key={i} value={i}>{i === 'Sab' ? 'Sab bharti dikhao' : i}</option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 h-5 text-sm font-bold text-emerald-600" aria-live="polite">
          {loaded && savedTick ? '✓ Save ho gaya — sirf aapke browser me' : ''}
        </p>
      </section>

      {/* ── Personal dashboard ── */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2" aria-label="Aapka hisaab">
        <div className="rounded-3xl bg-gradient-to-br from-[#0a2540] via-blue-900 to-blue-700 p-6 text-white shadow-md">
          <p className="text-xs font-black uppercase tracking-widest text-blue-200">
            Aapka DA — abhi {CURRENT_DA_PERCENT}% ({CURRENT_DA_EFFECTIVE} se)
          </p>
          {basic ? (
            <>
              <p className="mt-2 text-4xl font-black">{inr(daNow)}<span className="text-base font-bold text-blue-200"> /mahina</span></p>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Basic {inr(basic)} + DA {inr(daNow)} = <strong>{inr(basic + daNow)}</strong>
                {profile.level ? ` (${profile.level})` : ''}
              </p>
              <p className="mt-3 rounded-2xl bg-white/10 p-3 text-sm leading-relaxed">
                <strong>Anumaan:</strong> DA {ESTIMATE_DA_PERCENT}% hua to DA {inr(daEstimate)} hoga —
                har mahina <strong>{inr(monthlyGain)}</strong> zyada, aur 3 mahine ka arrear lagbhag{' '}
                <strong>{inr(monthlyGain * 3)}</strong>. Ye anumaan hai, sarkari ghoshna nahi.
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-blue-100">
              Upar apni Basic Pay ya Pay Level bharein — aapka DA, kul salary aur
              agle DA badhotri ka arrear yahi dikhega.
            </p>
          )}
          <Link href="/da-tracker/" className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-black text-blue-800 transition hover:bg-blue-50">
            DA Tracker kholein →
          </Link>
        </div>

        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
          <p className="text-xs font-black uppercase tracking-widest text-amber-700">
            {profile.cityName ? `${profile.cityName} me Sone ka Bhav` : 'Aaj Sone ka Bhav'}
          </p>
          <p className="mt-2 text-lg font-black leading-snug text-slate-950">
            {profile.cityName
              ? `${profile.cityName} ka aaj ka 24K / 22K rate, roz subah update`
              : 'Apna shahar chunein, roz ka bhav yahi milega'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={profile.city ? `/${profile.city}/` : '/gold-rate/'}
              className="rounded-full bg-amber-500 px-4 py-2 text-sm font-black text-white transition hover:bg-amber-600"
            >
              {profile.cityName ? `${profile.cityName} Gold Rate →` : 'Gold Rate Today →'}
            </Link>
            <Link href="/silver-rate/" className="rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-black text-amber-800 transition hover:bg-amber-100">
              Chandi ka Bhav →
            </Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Kisan hain? <Link href="/pm-kisan-status/" className="font-bold text-blue-700 underline">PM Kisan Status Hub</Link> par
            kist, eKYC aur Farmer ID ki saari madad ek jagah hai.
          </p>
        </div>
      </section>

      {/* ── Jobs for you ── */}
      <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="Aapke liye sarkari bharti">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-black text-slate-950">
            आपके लिए ताज़ा सरकारी भर्ती{profile.interest !== 'Sab' ? ` — ${profile.interest}` : ''}
          </h2>
          <Link href="/jobs/" className="text-sm font-black text-blue-700 hover:underline">Saari bharti →</Link>
        </div>
        <ul className="mt-4 divide-y divide-slate-100">
          {myJobs.map((j) => (
            <li key={j.slug} className="py-3">
              <Link href={`/jobs/${j.slug}/`} className="group block">
                <span className="font-bold leading-snug text-slate-900 group-hover:text-blue-700 group-hover:underline">{j.title}</span>
                <span className="mt-0.5 block text-sm text-slate-500">{j.organisation} · {j.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          onClick={() => {
            try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
            setProfile(EMPTY);
          }}
        >
          Meri jaankari mita dein
        </button>
        <p className="text-xs leading-relaxed text-slate-500">
          DA ki dar Department of Expenditure ke order par aadharit hai. Salary ka poora hisaab
          (HRA, TA, katauti) ke liye calculator use karein — ye page sirf DA ka andaza deta hai.
        </p>
      </div>
    </div>
  );
}
