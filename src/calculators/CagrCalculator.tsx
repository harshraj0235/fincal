"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { absoluteReturn, cagr, grow } from '@/lib/finance/cagr';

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

export const CagrCalculator: React.FC = () => {
  const [start, setStart] = useState(100000);
  const [end, setEnd] = useState(250000);
  const [years, setYears] = useState(7);
  const rate = useMemo(() => cagr(start, end, years), [start, end, years]);
  const ok = Number.isFinite(rate);
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">CAGR Calculator: Compound Annual Growth Rate</h1>
        <p className="text-gray-600 mt-2">The steady yearly rate that turns your starting value into your ending value. Use it to compare a fund, a stock, a property or your salary on the same footing.</p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-gray-200 p-5 space-y-5">
          <Field id="cagr-start" label="Starting value" value={start} onChange={setStart} min={1} max={1000000000} step={1000} suffix="₹" />
          <Field id="cagr-end" label="Ending value" value={end} onChange={setEnd} min={1} max={1000000000} step={1000} suffix="₹" />
          <Field id="cagr-years" label="Period" value={years} onChange={setYears} min={0.5} max={50} step={0.5} suffix="yrs" />
        </section>
        <section className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">
          <dl className="grid grid-cols-2 gap-4">
            <Stat label="CAGR" value={ok ? `${rate.toFixed(2)}%` : '—'} tone="text-emerald-700" />
            <Stat label="Total return" value={`${absoluteReturn(start, end).toFixed(1)}%`} />
            <Stat label="Gain" value={inr(end - start)} />
            <Stat label="Doubles every" value={ok && rate > 0 ? `${(Math.log(2) / Math.log(1 + rate / 100)).toFixed(1)} yrs` : '—'} />
          </dl>
          <p className="mt-4 text-sm text-emerald-900">{ok ? `${inr(start)} growing at ${rate.toFixed(2)}% a year for ${years} years reaches ${inr(end)}.` : 'Enter values above zero.'}</p>
        </section>
      </div>
      {ok && (
        <section className="mt-8 bg-white rounded-xl border border-gray-200 p-5 overflow-x-auto">
          <h2 className="text-xl font-semibold mb-3">Value at that rate, year by year</h2>
          <table className="w-full text-sm">
            <thead><tr className="text-left border-b"><th className="py-2">Year</th><th className="py-2 text-right">Value</th></tr></thead>
            <tbody>
              {Array.from({ length: Math.ceil(years) }, (_, i) => Math.min(i + 1, years)).map((y) => (
                <tr key={y} className="border-b last:border-0"><td className="py-1.5">{y}</td><td className="py-1.5 text-right">{inr(grow(start, rate, y))}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      <section className="mt-8 prose max-w-none">
        <h2>Formula</h2>
        <p>CAGR = (ending value ÷ starting value)<sup>1 ÷ years</sup> − 1. It ignores money added or withdrawn in between; for a SIP or several investments, use <Link href="/calculators/xirr-tracker/">XIRR</Link> instead.</p>
        <p>Compare growth tables in <Link href="/mutual-funds/">SIP and lump sum tables</Link>.</p>
      </section>
    </div>
  );
};

export default CagrCalculator;
