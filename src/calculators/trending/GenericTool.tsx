"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';

// Shared engine for the Dec 2026 trending tools. Each tool file supplies its own
// fields, formula and Hindi explainer; this component only renders inputs/results
// so every tool stays a real calculator without copy-pasted UI code.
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
  accent: string; // tailwind-safe hex for the result panel border/heading
  fields: ToolField[];
  compute: (v: Record<string, number>) => { stats: ToolStat[]; note: string };
  explainer: { heading: string; paragraphs: string[] };
  compare: { label: string; href: string }[];
};

export const inr = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(n));
export const num = (n: number) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));

export default function GenericTool({ config }: { config: ToolConfig }) {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.fields.map((f) => [f.key, f.default])),
  );
  const result = useMemo(() => config.compute(values), [config, values]);
  const set = (key: string, v: number, f: ToolField) =>
    setValues((prev) => ({ ...prev, [key]: Math.min(f.max, Math.max(f.min, Number.isFinite(v) ? v : f.min)) }));

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <section aria-label="Calculator inputs" className="space-y-5 rounded-xl border border-gray-200 bg-white p-5">
          {config.fields.map((f) => (
            <div key={f.key}>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label htmlFor={`tool-${f.key}`} className="text-sm font-medium text-gray-700">{f.label}</label>
                {f.type === 'select' ? (
                  <select
                    id={`tool-${f.key}`}
                    value={values[f.key]}
                    onChange={(e) => set(f.key, Number(e.target.value), f)}
                    className="rounded border border-gray-300 p-1.5 text-right"
                  >
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                ) : (
                  <span className="flex items-center gap-1">
                    <input
                      id={`tool-${f.key}`}
                      type="number"
                      value={values[f.key]}
                      min={f.min}
                      max={f.max}
                      step={f.step}
                      onChange={(e) => set(f.key, Number(e.target.value), f)}
                      className="w-32 rounded border border-gray-300 p-1.5 text-right"
                    />
                    {f.suffix && <span className="text-sm text-gray-500">{f.suffix}</span>}
                  </span>
                )}
              </div>
              {f.type !== 'select' && (
                <input
                  aria-label={f.label}
                  type="range"
                  value={values[f.key]}
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  onChange={(e) => set(f.key, Number(e.target.value), f)}
                  className="w-full"
                  style={{ accentColor: config.accent }}
                />
              )}
              {f.help && <p className="mt-1 text-xs text-gray-500">{f.help}</p>}
            </div>
          ))}
        </section>
        <section aria-label="Calculator result" className="rounded-xl border p-5" style={{ borderColor: config.accent, background: '#f8fafc' }}>
          <dl className="grid grid-cols-2 gap-4">
            {result.stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-white p-3">
                <dt className="text-xs text-gray-500">{s.label}</dt>
                <dd className="text-lg font-bold sm:text-xl" style={{ color: s.tone ?? '#111827' }}>{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-gray-700">{result.note}</p>
        </section>
      </div>
      <section className="mt-8 max-w-none">
        <h2 className="text-xl font-bold text-gray-900">{config.explainer.heading}</h2>
        {config.explainer.paragraphs.map((p, i) => (
          <p key={i} className="mt-3 leading-relaxed text-gray-700">{p}</p>
        ))}
        <p className="mt-4 text-sm">
          <span className="font-semibold text-gray-900">Aage check karo: </span>
          {config.compare.map((c, i) => (
            <span key={c.href}>
              {i > 0 && ' · '}
              <Link href={c.href} className="font-semibold text-blue-700 hover:underline">{c.label}</Link>
            </span>
          ))}
        </p>
      </section>
    </div>
  );
}
