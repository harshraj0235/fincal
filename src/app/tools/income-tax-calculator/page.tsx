import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import ClientComponent from './IncomeTaxCalculatorClient';
import { SCENARIO_LAKHS, lakhText, scenarioSlug } from '@/lib/tax/salaryScenarios';

export const metadata: Metadata = {
  title: 'Income Tax Calculator FY 2026-27: Old vs New Regime',
  description: 'Calculate income tax for FY 2026-27 (AY 2027-28) under the old and new regimes: ₹12 lakh rebate, ₹75,000 standard deduction, surcharge and cess, with the slab tables.',
  alternates: {
    canonical: 'https://moneycal.in/tools/income-tax-calculator/'
  }
};

export default function Page() {
  return (
    <>
      <ClientComponent />
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-semibold mb-2">Tax on common salaries</h2>
        <p className="mb-3 text-slate-600">
          Worked examples under both regimes, with slabs and break-even deductions. See also{' '}
          <Link href="/income-tax/" className="text-blue-700 underline">all income tax slabs and calculators</Link>.
        </p>
        <ul className="flex flex-wrap gap-2">
          {SCENARIO_LAKHS.map((l) => (
            <li key={l}><Link href={`/income-tax/${scenarioSlug(l)}/`} className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100">Tax on {lakhText(l)}</Link></li>
          ))}
        </ul>
      </section>
    </>
  );
}
