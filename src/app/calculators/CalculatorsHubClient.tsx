"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight, BadgePercent, Banknote, BarChart3, Building2, Calculator,
  ChartBar, CreditCard, GraduationCap, Home, Landmark, PiggyBank,
  Scale, Search, Shield, Sparkles, TrendingUp, Wallet, X,
} from 'lucide-react';
import { calculatorCategories } from '@/data/calculatorData';

const categoryIcons: Record<string, React.ReactNode> = {
  'Loan Calculators': <Wallet className="h-4 w-4" />,
  'Investment Calculators': <TrendingUp className="h-4 w-4" />,
  'Tax Calculators': <BadgePercent className="h-4 w-4" />,
  'Salary & Government Calculators': <Banknote className="h-4 w-4" />,
  'Real Estate & Tax Calculators': <Home className="h-4 w-4" />,
  'Retirement Calculators': <PiggyBank className="h-4 w-4" />,
  'Business Calculators': <Building2 className="h-4 w-4" />,
  'Property Calculators': <Home className="h-4 w-4" />,
  'Insurance Calculators': <Shield className="h-4 w-4" />,
  'Banking & Finance Tools': <Landmark className="h-4 w-4" />,
  'FinTech & Payments': <CreditCard className="h-4 w-4" />,
  'Investments & Wealth Management': <ChartBar className="h-4 w-4" />,
  'Personal Finance': <Scale className="h-4 w-4" />,
  'Math & Education Calculators': <GraduationCap className="h-4 w-4" />,
  'Advisor & Marketing Tools': <BarChart3 className="h-4 w-4" />,
};

const popular: { id: string; label: string; hint: string }[] = [
  { id: 'emi-calculator', label: 'EMI', hint: 'Loan ki monthly kist' },
  { id: 'sip-calculator', label: 'SIP', hint: 'Kitna paisa banega' },
  { id: 'income-tax-calculator', label: 'Income Tax', hint: 'Tax kitna lagega' },
  { id: 'salary-calculator', label: 'Salary', hint: 'CTC se in-hand' },
  { id: 'ppf-calculator', label: 'PPF', hint: 'Maturity amount' },
  { id: 'fd-calculator', label: 'FD', hint: 'Interest kitna milega' },
  { id: 'home-loan-calculator', label: 'Home Loan', hint: 'EMI aur eligibility' },
  { id: 'gst-calculator', label: 'GST', hint: 'GST jodein ya nikalein' },
];

const quickSearches = ['EMI', 'SIP', 'income tax', 'PPF', 'GST', 'salary', 'home loan', 'FD', 'NPS', 'gratuity'];

// Words people type that are not part of a calculator name.
const stopWords = new Set(['kitni', 'kitna', 'kitne', 'hogi', 'hoga', 'banega', 'lagega', 'milega', 'kaise', 'nikalein', 'nikale', 'karein', 'calculator', 'calculators', 'online', 'free', 'india', 'me', 'mein', 'se', 'par', 'ka', 'ki', 'ke', 'aur']);

function cleanCategory(name: string) {
  return name.replace(/ Calculators?$/, '').replace(' & ', ' / ');
}

const PAGE = 24;

export default function CalculatorsHubClient() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  // Truncated cards (guides/jobs pattern): render 24, "aur dikhao" adds 24,
  // so hub HTML stays <200KB instead of SSR-ing every calculator card.
  const [shown, setShown] = useState(PAGE);
  const inputRef = useRef<HTMLInputElement>(null);

  const allCalculators = useMemo(() => {
    const seen = new Set<string>();
    return calculatorCategories.flatMap((cat) =>
      cat.calculators
        .filter((calc) => {
          if (seen.has(calc.id) || calc.id === 'take-home-salary-calculator') return false; // 301 -> ctc-calculator, don't link redirected URL
          seen.add(calc.id);
          return true;
        })
        .map((calc) => ({ ...calc, categoryName: cat.name, categoryId: cat.id })),
    );
  }, []);

  const popularCalculators = useMemo(
    () =>
      popular
        .map((p) => {
          const calc = allCalculators.find((c) => c.id === p.id);
          return calc ? { ...calc, label: p.label, hint: p.hint } : null;
        })
        .filter(Boolean) as (typeof allCalculators[number] & { label: string; hint: string })[],
    [allCalculators],
  );

  const results = useMemo(() => {
    const terms = search.toLowerCase().split(/[^a-z0-9\u0900-\u097f]+/).filter((t) => t && !stopWords.has(t));
    const pool = activeCategory ? allCalculators.filter((c) => c.categoryId === activeCategory) : allCalculators;
    if (terms.length === 0) return pool;
    const scored = pool
      .map((calc) => {
        const name = calc.name.toLowerCase();
        const haystack = [calc.name, calc.description, calc.categoryName, calc.hinglishTitle || '', ...(calc.keywords || [])]
          .join(' ')
          .toLowerCase();
        if (!terms.every((t) => haystack.includes(t))) return null;
        let score = 0;
        for (const t of terms) {
          if (name.startsWith(t)) score += 4;
          else if (name.includes(t)) score += 3;
          else if ((calc.keywords || []).some((k) => k.toLowerCase().includes(t))) score += 2;
          else score += 1;
        }
        return { calc, score };
      })
      .filter(Boolean) as { calc: typeof allCalculators[number]; score: number }[];
    return scored.sort((a, b) => b.score - a.score || a.calc.name.localeCompare(b.calc.name)).map((s) => s.calc);
  }, [search, activeCategory, allCalculators]);

  const grouped = useMemo(() => {
    if (search.trim() || activeCategory) return null;
    let remaining = shown;
    return calculatorCategories
      .map((cat) => {
        const all = results.filter((c) => c.categoryId === cat.id);
        const items = all.slice(0, Math.max(0, remaining));
        remaining -= items.length;
        return { cat, items, total: all.length };
      })
      .filter((g) => g.items.length > 0);
  }, [results, search, activeCategory, shown]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searching = Boolean(search.trim() || activeCategory);

  const card = (calc: typeof allCalculators[number]) => (
    <Link
      key={calc.id}
      href={calc.url || `/calculators/${calc.id}/`}
      className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-blue-300 hover:shadow-[0_6px_20px_-8px_rgba(37,99,235,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
        {categoryIcons[calc.categoryName] || <Calculator className="h-4 w-4" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold text-slate-900 group-hover:text-blue-700">
          {calc.name.replace(/ Calculator$/, '')}
        </span>
        <span className="block truncate text-xs text-slate-500">{cleanCategory(calc.categoryName)}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 group-hover:translate-x-0.5 group-hover:text-blue-600 transition" />
    </Link>
  );

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-20 pt-20">
      {/* Header + search */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" /> {allCalculators.length} free calculators · login nahi chahiye
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Kaunsa hisaab chahiye?
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Neeche search karein — EMI, SIP, tax, salary, PPF… jo chahiye type karein, calculator turant milega.
          </p>

          <div className="relative mt-6 max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              ref={inputRef}
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setShown(PAGE); }}
              placeholder="Search karein… jaise EMI, SIP, income tax"
              aria-label="Calculator search karein"
              className="w-full rounded-2xl border-2 border-slate-200 bg-white py-4 pl-12 pr-12 text-base text-slate-900 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.35)] placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            {search ? (
              <button
                onClick={() => { setSearch(''); setShown(PAGE); }}
                aria-label="Search saaf karein"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <kbd className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-slate-50 px-1.5 text-xs text-slate-400 sm:block">/</kbd>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-slate-500">Log ye khojte hain:</span>
            {quickSearches.map((q) => (
              <button
                key={q}
                onClick={() => { setSearch(q); setShown(PAGE); }}
                className={`rounded-full border px-3 py-1 text-[13px] font-medium transition ${
                  search.toLowerCase() === q.toLowerCase()
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Popular */}
        {!searching && (
          <section aria-label="Sabse zyada use hone wale" className="pt-10">
            <h2 className="text-lg font-bold text-slate-950">Sabse zyada use hone wale</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {popularCalculators.map((calc) => (
                <Link
                  key={calc.id}
                  href={calc.url || `/calculators/${calc.id}/`}
                  className="group rounded-2xl bg-blue-700 p-4 text-white transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:p-5"
                >
                  <span className="flex items-center justify-between">
                    <span className="text-xl font-extrabold tracking-tight sm:text-2xl">{calc.label}</span>
                    <ArrowRight className="h-5 w-5 opacity-60 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </span>
                  <span className="mt-1 block text-[13px] text-blue-100">{calc.hint}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-10 pt-10 lg:grid-cols-[220px_1fr]">
          {/* Categories */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">Category chunein</h2>
            <nav aria-label="Calculator categories" className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              <button
                onClick={() => { setActiveCategory(null); setShown(PAGE); }}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                  !activeCategory ? 'bg-blue-700 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-blue-300 lg:bg-transparent lg:ring-0 lg:hover:bg-blue-50'
                }`}
              >
                <span className="flex items-center gap-2"><Calculator className="h-4 w-4" /> Sab calculators</span>
                <span className={!activeCategory ? 'text-blue-200' : 'text-slate-400'}>{allCalculators.length}</span>
              </button>
              {calculatorCategories.map((cat) => {
                const count = allCalculators.filter((c) => c.categoryId === cat.id).length;
                if (!count) return null;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => { setActiveCategory(active ? null : cat.id); setShown(PAGE); }}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                      active ? 'bg-blue-700 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:ring-blue-300 lg:bg-transparent lg:ring-0 lg:hover:bg-blue-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      {categoryIcons[cat.name] || <Calculator className="h-4 w-4" />}
                      {cleanCategory(cat.name)}
                    </span>
                    <span className={active ? 'text-blue-200' : 'text-slate-400'}>{count}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Results */}
          <main>
            {searching && (
              <p className="mb-4 text-sm text-slate-600" role="status">
                <strong className="text-slate-900">{results.length}</strong>{' '}
                {results.length === 1 ? 'calculator mila' : 'calculators mile'}
                {search.trim() && <> “<strong className="text-slate-900">{search.trim()}</strong>” ke liye</>}
                {' · '}
                <button onClick={() => { setSearch(''); setActiveCategory(null); setShown(PAGE); }} className="font-medium text-blue-700 hover:underline">
                  Sab dikhayein
                </button>
              </p>
            )}

            {results.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <Search className="mx-auto h-10 w-10 text-slate-300" />
                <h2 className="mt-4 text-lg font-bold text-slate-900">Ye calculator nahi mila</h2>
                <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                  Chhota shabd try karein — jaise “EMI”, “SIP” ya “tax”. Ya category se chunein.
                </p>
                <button
                  onClick={() => { setSearch(''); setActiveCategory(null); setShown(PAGE); }}
                  className="mt-5 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Sab calculators dikhayein
                </button>
              </div>
            ) : grouped ? (
              grouped.map(({ cat, items, total }) => (
                <section key={cat.id} className="mb-10" aria-label={cat.name}>
                  <div className="mb-3 flex items-baseline justify-between gap-3">
                    <h2 className="text-lg font-bold text-slate-950">{cleanCategory(cat.name)}</h2>
                    <button onClick={() => { setActiveCategory(cat.id); setShown(PAGE); }} className="shrink-0 text-[13px] font-medium text-blue-700 hover:underline">
                      Sirf ye {total} dikhayein
                    </button>
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">{items.map(card)}</div>
                </section>
              ))
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2">{results.slice(0, shown).map(card)}</div>
            )}

            {shown < results.length && (
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => setShown((n) => n + PAGE)}
                  className="rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  और calculators दिखाओ ({results.length - shown} बचे)
                </button>
              </div>
            )}

            <p className="mt-12 rounded-2xl bg-white p-5 text-sm leading-relaxed text-slate-600 ring-1 ring-slate-200">
              <strong className="text-slate-900">Note:</strong> Saare calculators muft hain aur login nahi maangte.
              Result andaaz ke liye hai — loan, tax ya investment ka final faisla lene se pehle bank / official
              website par rate aur niyam zaroor check karein.
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}
