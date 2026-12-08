'use client';
import { useState } from 'react';
import { jewelleryPrice, JEWELLERY_GST_PCT } from '@/lib/finance/goldPrice';

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

function Field({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input type="number" inputMode="decimal" min={0} step={step} value={Number.isFinite(value) ? value : ''}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-500 focus:outline-none" />
    </label>
  );
}

/** Turns the rate a jeweller quotes into the final bill. The user enters the rate; nothing here is market data. */
export default function JewelleryPriceCalculator({ metal = 'gold' }: { metal?: 'gold' | 'silver' }) {
  const [rate, setRate] = useState(NaN);
  const [grams, setGrams] = useState(10);
  const [making, setMaking] = useState(metal === 'gold' ? 12 : 8);
  const r = jewelleryPrice({ ratePerGram: rate || 0, grams: grams || 0, makingPct: making || 0 });
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={`Rate quoted, ₹ per gram (${metal === 'gold' ? 'for the purity you buy' : 'silver'})`} value={rate} onChange={setRate} />
        <Field label="Weight (grams)" value={grams} onChange={setGrams} step={0.1} />
        <Field label="Making charge (% of metal value)" value={making} onChange={setMaking} step={0.5} />
      </div>
      {rate > 0 ? (
        <dl className="mt-5 grid gap-3 sm:grid-cols-4 text-center">
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-500">Metal value</dt><dd className="font-semibold">{inr(r.metal)}</dd></div>
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-500">Making charge</dt><dd className="font-semibold">{inr(r.making)}</dd></div>
          <div className="rounded-lg bg-slate-50 p-3"><dt className="text-xs text-slate-500">GST {JEWELLERY_GST_PCT}%</dt><dd className="font-semibold">{inr(r.gst)}</dd></div>
          <div className="rounded-lg bg-blue-50 p-3"><dt className="text-xs text-blue-700">Total bill</dt><dd className="text-lg font-bold text-blue-800">{inr(r.total)}</dd></div>
        </dl>
      ) : (
        <p className="mt-4 text-sm text-slate-600">Enter the rate your jeweller quotes today to see the full bill.</p>
      )}
    </div>
  );
}
