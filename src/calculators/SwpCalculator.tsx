"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { projectSwp } from '@/lib/finance/swp';

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const PRESETS = [
  { label: 'Retirement (₹50L, ₹30k/mo)', corpus: 5000000, withdrawal: 30000, rate: 8, years: 20, stepUp: 0 },
  { label: 'Inflation-linked (₹1Cr, ₹50k/mo, +5%/yr)', corpus: 10000000, withdrawal: 50000, rate: 9, years: 25, stepUp: 5 },
  { label: 'Child education (₹20L, ₹40k/mo)', corpus: 2000000, withdrawal: 40000, rate: 7, years: 5, stepUp: 0 },
];

function Field({ id, label, value, onChange, min, max, step, suffix }: { id: string; label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; suffix?: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
        <div className="flex items-center gap-1">
          <input
            id={id}
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
            className="w-32 p-1.5 border border-gray-300 rounded text-right"
          />
          {suffix && <span className="text-sm text-gray-500">{suffix}</span>}
        </div>
      </div>
      <input aria-label={label} type="range" value={value} min={min} max={max} step={step} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-emerald-600" />
    </div>
  );
}

export const SwpCalculator: React.FC = () => {
  const [corpus, setCorpus] = useState(5000000);
  const [withdrawal, setWithdrawal] = useState(30000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);
  const [stepUp, setStepUp] = useState(0);

  const result = useMemo(
    () => projectSwp({ corpus, monthlyWithdrawal: withdrawal, annualReturnPct: rate, years, annualStepUpPct: stepUp }),
    [corpus, withdrawal, rate, years, stepUp]
  );

  const lasted = result.depletedAfterMonths;

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">SWP Calculator: Systematic Withdrawal Plan</h1>
        <p className="text-gray-600 mt-2">
          See how long a mutual fund corpus lasts when you withdraw a fixed amount every month, with an optional yearly increase to keep pace with inflation.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-6">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setCorpus(p.corpus); setWithdrawal(p.withdrawal); setRate(p.rate); setYears(p.years); setStepUp(p.stepUp); }}
            className="px-3 py-1.5 text-sm rounded-full border border-emerald-300 text-emerald-800 hover:bg-emerald-50"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-gray-200 p-5 space-y-5">
          <Field id="swp-corpus" label="Total investment (corpus)" value={corpus} onChange={setCorpus} min={10000} max={100000000} step={10000} suffix="₹" />
          <Field id="swp-withdrawal" label="Monthly withdrawal" value={withdrawal} onChange={setWithdrawal} min={500} max={1000000} step={500} suffix="₹" />
          <Field id="swp-rate" label="Expected annual return" value={rate} onChange={setRate} min={0} max={20} step={0.1} suffix="%" />
          <Field id="swp-years" label="Withdrawal period" value={years} onChange={setYears} min={1} max={40} step={1} suffix="yrs" />
          <Field id="swp-stepup" label="Yearly increase in withdrawal" value={stepUp} onChange={setStepUp} min={0} max={15} step={0.5} suffix="%" />
        </section>

        <section className="bg-emerald-50 rounded-xl border border-emerald-200 p-5">
          <dl className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-3">
              <dt className="text-xs text-gray-500">Total withdrawn</dt>
              <dd className="text-xl font-bold text-gray-900">{inr(result.totalWithdrawn)}</dd>
            </div>
            <div className="bg-white rounded-lg p-3">
              <dt className="text-xs text-gray-500">Balance left</dt>
              <dd className="text-xl font-bold text-gray-900">{inr(result.finalBalance)}</dd>
            </div>
            <div className="bg-white rounded-lg p-3">
              <dt className="text-xs text-gray-500">Growth earned</dt>
              <dd className="text-xl font-bold text-emerald-700">{inr(result.totalGrowth)}</dd>
            </div>
            <div className="bg-white rounded-lg p-3">
              <dt className="text-xs text-gray-500">Corpus lasts</dt>
              <dd className={`text-xl font-bold ${lasted ? 'text-red-600' : 'text-emerald-700'}`}>
                {lasted ? `${Math.floor(lasted / 12)} yr ${lasted % 12} mo` : `Full ${years} years`}
              </dd>
            </div>
          </dl>
          <p className={`mt-4 text-sm ${lasted ? 'text-red-700' : 'text-emerald-800'}`}>
            {lasted
              ? 'The corpus runs out before the end of the period. Lower the withdrawal, shorten the period or plan for a lower step-up.'
              : 'The corpus lasts the whole period at the assumed return.'}
          </p>
        </section>
      </div>

      <section className="mt-8 bg-white rounded-xl border border-gray-200 p-5 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-3">Year-by-year balance</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Year</th>
              <th className="py-2 text-right">Withdrawn</th>
              <th className="py-2 text-right">Growth</th>
              <th className="py-2 text-right">Closing balance</th>
            </tr>
          </thead>
          <tbody>
            {result.yearly.map((y) => (
              <tr key={y.year} className="border-b last:border-0">
                <td className="py-1.5">{y.year}</td>
                <td className="py-1.5 text-right">{inr(y.withdrawn)}</td>
                <td className="py-1.5 text-right">{inr(y.growth)}</td>
                <td className="py-1.5 text-right font-medium">{inr(y.closingBalance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <article className="prose max-w-none mt-8">
        <h2>How this SWP calculator works</h2>
        <p>
          Each month the remaining corpus grows at the expected annual return divided by 12, and then the withdrawal is taken out. If you set a yearly
          increase, the monthly withdrawal goes up by that percentage at the start of every new year. The calculator stops when the corpus reaches zero.
        </p>
        <p>
          Mutual fund returns are not fixed, so treat the result as a projection, not a promise. A sequence of poor returns early in the withdrawal phase
          shortens how long the money lasts, so many investors keep one to three years of withdrawals in a debt or liquid fund.
        </p>
        <h2>How SWP withdrawals are taxed</h2>
        <p>
          Each withdrawal is a redemption of units, so only the gain portion of each withdrawal is taxed, not the whole amount. For equity-oriented funds,
          gains on units held over 12 months are long-term capital gains taxed at 12.5% above ₹1.25 lakh a year; shorter holdings are taxed at 20%. For debt
          funds bought on or after 1 April 2023, gains are taxed at your slab rate. Check the{' '}
          <Link href="/calculators/capital-gains-tax-calculator/" className="text-emerald-700 underline">capital gains tax calculator</Link> for your case.
        </p>
        <p className="text-sm text-gray-500">
          This calculator is for education and planning. It is not investment advice. Read the scheme documents and consult a SEBI-registered adviser for
          personal advice.
        </p>
      </article>
    </div>
  );
};

export default SwpCalculator;
