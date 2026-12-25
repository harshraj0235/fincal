"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { hikePct, salaryHike } from '@/lib/finance/cagr';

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

export const SalaryHikeCalculator: React.FC = () => {
  const [current, setCurrent] = useState(1200000);
  const [hike, setHike] = useState(10);
  const [inflation, setInflation] = useState(6);
  const [offer, setOffer] = useState(0);
  const r = useMemo(() => salaryHike(current, hike, inflation), [current, hike, inflation]);
  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Salary Hike Calculator</h1>
        <p className="text-gray-600 mt-2">Your new salary after an appraisal hike, the extra you get each month, and how much of the raise is left after inflation. Or enter an offer to see the hike it gives.</p>
      </header>
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-gray-200 p-5 space-y-5">
          <Field id="hike-current" label="Current salary (yearly)" value={current} onChange={setCurrent} min={10000} max={100000000} step={10000} suffix="₹" />
          <Field id="hike-pct" label="Hike" value={hike} onChange={setHike} min={0} max={200} step={0.5} suffix="%" />
          <Field id="hike-inflation" label="Inflation" value={inflation} onChange={setInflation} min={0} max={15} step={0.5} suffix="%" />
          <Field id="hike-offer" label="Or: new offer (yearly)" value={offer} onChange={setOffer} min={0} max={100000000} step={10000} suffix="₹" />
        </section>
        <section className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">
          <dl className="grid grid-cols-2 gap-4">
            <Stat label="New salary" value={inr(r.next)} tone="text-emerald-700" />
            <Stat label="Extra a year" value={inr(r.increase)} />
            <Stat label="Extra a month (before tax)" value={inr(r.monthlyIncrease)} />
            <Stat label="Raise after inflation" value={`${r.realPct.toFixed(2)}%`} tone={r.realPct < 0 ? 'text-red-600' : undefined} />
          </dl>
          {offer > 0 && <p className="mt-4 text-sm text-emerald-900">An offer of {inr(offer)} is a hike of <strong>{hikePct(current, offer).toFixed(1)}%</strong> on {inr(current)}.</p>}
          {r.realPct < 0 && <p className="mt-4 text-sm text-red-700">The hike is below inflation: the new salary buys less than the old one did.</p>}
        </section>
      </div>
      <section className="mt-8 prose max-w-none">
        <h2>How it is worked out</h2>
        <p>New salary = current salary × (1 + hike %). Raise after inflation = (1 + hike) ÷ (1 + inflation) − 1. Figures are before tax: see what reaches your bank account in the <Link href="/calculators/ctc-calculator/">CTC to in-hand calculator</Link> or the <Link href="/salary/">in-hand salary tables</Link>.</p>
      </section>
      <section data-batch4="hindi-faq" className="mx-auto w-full max-w-5xl px-4 py-8"><div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="text-xl font-bold text-slate-900">हिंदी में आम सवाल</h2><p className="mt-2 rounded-lg bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900 leading-relaxed">अपडेट नोट (25 दिसंबर 2026): Hike % हमेशा current CTC/gross पर लगता है, in-hand पर नहीं — PF और tax बढ़ने से in-hand में बढ़ोतरी hike % से कम दिख सकती है। महंगाई के बाद की असली बढ़ोतरी = (1 + hike) ÷ (1 + inflation) − 1 से निकाली गई है।</p><div className="border-b border-slate-100 py-3"><h3 className="font-semibold text-slate-800">10% hike पर in-hand भी 10% बढ़ेगा क्या?</h3><p className="text-sm text-slate-600 mt-1 leading-relaxed">ज़रूरी नहीं। Basic बढ़ने से PF कटौती बढ़ती है और tax slab के हिसाब से TDS भी बढ़ सकता है, इसलिए in-hand की बढ़ोतरी आम तौर पर hike % से कम होती है। नया CTC डालकर in-hand अलग से check करें।</p></div><div className="border-b border-slate-100 py-3"><h3 className="font-semibold text-slate-800">Job switch में कितना hike मांगना सही है?</h3><p className="text-sm text-slate-600 mt-1 leading-relaxed">यह role, market rate और variable pay के हिस्से पर निर्भर करता है। सिर्फ % न देखें — fixed बनाम variable का अनुपात, PF/gratuity CTC में है या नहीं, और joining bonus की शर्तें भी compare करें।</p></div><h3 className="mt-4 font-semibold text-slate-800">संबंधित calculators</h3><ul className="mt-1 list-disc pl-5 text-sm space-y-1"><li><a className="text-blue-700 hover:underline" href="/calculators/ctc-calculator/">CTC to In-Hand</a></li><li><a className="text-blue-700 hover:underline" href="/salary/">In-Hand Salary Tables</a></li><li><a className="text-blue-700 hover:underline" href="/calculators/salary-calculator">Salary Calculator</a></li></ul></div></section>

    </div>
  );
};

export default SalaryHikeCalculator;
