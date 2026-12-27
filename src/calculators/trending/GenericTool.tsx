"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';

// Shared engine for the Dec 2026 trending tools. Each tool supplies fields,
// formula and Hindi explainer; this component renders one premium, easy UI
// (C2 white/blue) so every new tool looks good and is simple to use:
// step 1 details -> step 2 big result, sticky on desktop, reset + copy.
export type ToolField = {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  default: number;
  suffix?: string;
  type?: 'number' | 'select';
  options?: { label: string; value: number }[];
  help?: string;
};
export type ToolStat = { label: string; value: string; tone?: string };
export type ToolConfig = {
  accent: string;
  fields: ToolField[];
  compute: (v: Record<string, number>) => { stats: ToolStat[]; note: string };
  explainer: { heading: string; paragraphs: string[] };
  compare: { label: string; href: string }[];
};

export const inr = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(n));
export const num = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));

const fmt = (f: ToolField, v: number) =>
  f.suffix === '₹' ? inr(v) : `${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(v)}${f.suffix ? ` ${f.suffix}` : ''}`;

export default function GenericTool({ config }: { config: ToolConfig }) {
  const defaults = useMemo(
    () => Object.fromEntries(config.fields.map((f) => [f.key, f.default])),
    [config],
  );
  const [values, setValues] = useState<Record<string, number>>(defaults);
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => config.compute(values), [config, values]);
  const set = (key: string, v: number, f: ToolField) =>
    setValues((prev) => ({ ...prev, [key]: Math.min(f.max, Math.max(f.min, Number.isFinite(v) ? v : f.min)) }));
  const [hero, ...rest] = result.stats;

  const copyResult = async () => {
    const text = result.stats.map((s) => `${s.label}: ${s.value}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6">
      {/* How to use — 2 simple steps */}
      <ol className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-blue-950">
        <li className="flex items-center gap-2 rounded-full bg-blue-700 px-3.5 py-1.5 text-white">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-bold text-blue-700">1</span>
          Apni details bharo
        </li>
        <li aria-hidden="true" className="text-blue-400">→</li>
        <li className="flex items-center gap-2 rounded-full bg-emerald-600 px-3.5 py-1.5 text-white">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-bold text-emerald-700">2</span>
          Result turant dekho
        </li>
        <li className="ml-auto">
          <button
            type="button"
            onClick={() => setValues(defaults)}
            className="rounded-full border border-blue-300 bg-white px-3.5 py-1.5 font-semibold text-blue-800 transition hover:bg-blue-50"
          >
            ↺ Reset
          </button>
        </li>
      </ol>

      <div className="grid items-start gap-5 lg:grid-cols-[1.05fr_1fr]">
        {/* Inputs */}
        <section aria-label="Calculator inputs" className="rounded-3xl border border-blue-100 bg-white p-4 shadow-[0_8px_30px_rgba(30,64,175,0.08)] sm:p-6">
          <div className="space-y-4">
            {config.fields.map((f) => (
              <div key={f.key} className="rounded-2xl bg-blue-50/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor={`tool-${f.key}`} className="max-w-[60%] text-[15px] font-semibold leading-snug text-slate-800">
                    {f.label}
                  </label>
                  {f.type === 'select' ? (
                    <select
                      id={`tool-${f.key}`}
                      value={values[f.key]}
                      onChange={(e) => set(f.key, Number(e.target.value), f)}
                      className="min-h-11 max-w-full rounded-xl border-2 border-blue-200 bg-white px-3 py-2 font-semibold text-blue-950 outline-none focus:border-blue-600"
                    >
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="flex items-center overflow-hidden rounded-xl border-2 border-blue-200 bg-white focus-within:border-blue-600">
                      {f.suffix === '₹' && <span className="pl-3 font-bold text-blue-700">₹</span>}
                      <input
                        id={`tool-${f.key}`}
                        type="number"
                        inputMode="decimal"
                        value={values[f.key]}
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        onChange={(e) => set(f.key, Number(e.target.value), f)}
                        className="min-h-11 w-32 bg-transparent px-2 py-2 text-right text-lg font-bold text-blue-950 outline-none"
                      />
                      {f.suffix && f.suffix !== '₹' && <span className="pr-3 text-sm font-semibold text-slate-500">{f.suffix}</span>}
                    </span>
                  )}
                </div>
                {f.type !== 'select' && (
                  <>
                    <input
                      aria-label={f.label}
                      type="range"
                      value={values[f.key]}
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      onChange={(e) => set(f.key, Number(e.target.value), f)}
                      className="mt-3 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-blue-200 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-blue-700 [&::-webkit-slider-thumb]:shadow"
                    />
                    <div className="mt-1 flex justify-between text-xs font-medium text-slate-500">
                      <span>{fmt(f, f.min)}</span>
                      <span className="font-bold text-blue-700">{fmt(f, values[f.key])}</span>
                      <span>{fmt(f, f.max)}</span>
                    </div>
                  </>
                )}
                {f.help && <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{f.help}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Result — sticky on desktop so it stays visible while sliding */}
        <section aria-label="Calculator result" className="overflow-hidden rounded-3xl shadow-[0_12px_40px_rgba(30,64,175,0.18)] lg:sticky lg:top-24">
          <div className="bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 p-5 text-white sm:p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-200">Aapka result</p>
            {hero && (
              <>
                <p className="mt-1 text-[15px] text-blue-100">{hero.label}</p>
                <p className="mt-1 break-words text-4xl font-extrabold leading-tight sm:text-5xl">{hero.value}</p>
              </>
            )}
            <button
              type="button"
              onClick={copyResult}
              className="mt-4 min-h-11 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-50"
            >
              {copied ? '✓ Copy ho gaya' : 'Result copy karo'}
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-3 bg-blue-50/70 p-4 sm:p-5">
            {rest.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-3.5 shadow-sm">
                <dt className="text-[13px] leading-snug text-slate-500">{s.label}</dt>
                <dd className="mt-1 break-words text-lg font-extrabold leading-snug text-blue-950">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="bg-amber-50 px-5 py-4 text-sm leading-relaxed text-amber-900">
            <span className="font-bold">Dhyan dein: </span>{result.note}
          </p>
        </section>
      </div>

      {/* Explainer + next tools */}
      <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-[0_8px_30px_rgba(30,64,175,0.06)] sm:p-7">
        <h2 className="text-xl font-extrabold text-blue-950 sm:text-2xl">{config.explainer.heading}</h2>
        {config.explainer.paragraphs.map((p, i) => (
          <p key={i} className="mt-3 leading-relaxed text-slate-700">{p}</p>
        ))}
        <h3 className="mt-6 text-base font-bold text-blue-950">Aage ye bhi check karo</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {config.compare.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="flex min-h-12 items-center justify-between gap-2 rounded-2xl border border-blue-200 bg-blue-50/60 px-4 py-3 font-semibold text-blue-900 transition hover:border-blue-500 hover:bg-blue-50"
              >
                {c.label}
                <span aria-hidden="true" className="text-blue-600">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-slate-500">
          Saare calculators ek jagah: <Link href="/calculators/" className="font-bold text-blue-700 hover:underline">Calculators hub — search karke dhundho</Link>
        </p>
      </section>
    </div>
  );
}
