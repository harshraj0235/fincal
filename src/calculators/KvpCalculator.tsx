"use client";
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { kvp } from '@/lib/finance/kvp';
import { QUARTER } from '@/data/rates/smallSavings';

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function Field({ id, label, value, onChange, min, max, step, suffix }: { id: string; label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; suffix?: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
        <div className="flex items-center gap-1">
          <input id={id} type="number" value={value} min={min} max={max} step={step}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
            className="w-32 p-1.5 border border-gray-300 rounded text-right" />
          {suffix && <span className="text-sm text-gray-500">{suffix}</span>}
        </div>
      </div>
      <input aria-label={label} type="range" value={value} min={min} max={max} step={step} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-emerald-600" />
    </div>
  );
}

const Stat = ({ label, value, tone }: { label: string; value: string; tone?: string }) => (
  <div className="bg-white rounded-lg p-3"><dt className="text-xs text-gray-500">{label}</dt><dd className={`text-xl font-bold ${tone ?? 'text-gray-900'}`}>{value}</dd></div>
);

const fmtDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export const KvpCalculator: React.FC = () => {
  const [deposit, setDeposit] = useState(100000);
  const [date, setDate] = useState('2026-12-01');
  // The page is static: default to today once it loads in the browser.
  useEffect(() => setDate(new Date().toISOString().slice(0, 10)), []);
  const r = useMemo(() => kvp(deposit, new Date(`${date}T00:00:00`)), [deposit, date]);
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">KVP Calculator: Kisan Vikas Patra Maturity</h1>
        <p className="text-gray-600 mt-2">Kisan Vikas Patra doubles your deposit. At the current {r.rate}% rate it matures in {r.months} months ({Math.floor(r.months / 12)} years {r.months % 12} months). Rates for {QUARTER}.</p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-gray-200 p-5 space-y-5">
          <Field id="kvp-deposit" label="Deposit" value={deposit} onChange={setDeposit} min={1000} max={100000000} step={1000} suffix="₹" />
          <div>
            <label htmlFor="kvp-date" className="text-sm font-medium text-gray-700">Purchase date</label>
            <input id="kvp-date" type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className="mt-1 w-full p-2 border border-gray-300 rounded" />
          </div>
          <p className="text-xs text-gray-500">Minimum ₹1,000, in multiples of ₹100; no upper limit. Certificates bought earlier keep the rate and period in force on their purchase date.</p>
        </section>
        <section className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">
          <dl className="grid grid-cols-2 gap-4">
            <Stat label="Maturity value" value={inr(r.maturityValue)} tone="text-emerald-700" />
            <Stat label="Interest" value={inr(r.interest)} />
            <Stat label="Matures on" value={fmtDate(r.maturityDate)} />
            <Stat label="Effective yearly rate" value={`${r.effectivePct.toFixed(2)}%`} />
          </dl>
          <p className="mt-4 text-sm text-emerald-900">KVP interest is taxable at your slab rate and does not qualify for section 80C.</p>
        </section>
      </div>
      <section className="mt-8 prose max-w-none">
        <h2>Compare</h2>
        <p>See every small savings scheme with its current rate and tax treatment on the <Link href="/savings-schemes/">small savings schemes page</Link>, or the <Link href="/blog/kisan-vikas-patra-explained/">KVP guide</Link>.</p>
      </section>
    </div>
  );
};

export default KvpCalculator;
