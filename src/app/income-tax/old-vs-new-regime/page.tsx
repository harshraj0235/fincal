import type { Metadata } from 'next';
import Link from 'next/link';
import { regimeTable, OLD_REGIME_LEVELS } from '@/lib/tax/regimeTable';
import { DEFAULT_TAX_YEAR, RULES_AS_OF, STANDARD_DEDUCTION } from '@/lib/tax/incomeTax';
import { lakhText, scenarioSlug, SCENARIO_LAKHS } from '@/lib/tax/salaryScenarios';

const SITE = 'https://moneycal.in';
const URL_PATH = '/income-tax/old-vs-new-regime/';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const lakhs = (n: number) => `₹${(n / 100000).toLocaleString('en-IN', { maximumFractionDigits: 2 })} lakh`;

export const metadata: Metadata = {
  title: `Old vs New Tax Regime at Every Salary (${DEFAULT_TAX_YEAR}): Break-Even Deductions Table`,
  description: `Tax under the new and old regimes for salaries from ₹4 lakh to ₹50 lakh in ${DEFAULT_TAX_YEAR}, and the deductions you need before the old regime saves money. Computed from the Finance Act rules.`,
  alternates: { canonical: `${SITE}${URL_PATH}` },
};

export default function Page() {
  const rows = regimeTable();
  const taxed = rows.filter((r) => r.newTax > 0);
  const peak = taxed.reduce((a, b) => ((b.breakEven ?? 0) > (a.breakEven ?? 0) ? b : a), taxed[0]);
  const at = (lakh: number) => rows.find((r) => r.lakh === lakh)!;
  const highFlat = rows.filter((r) => r.lakh >= 25).every((r) => r.breakEven === at(25).breakEven);

  const faqs = [
    {
      q: `Up to what salary is there no tax in the new regime in ${DEFAULT_TAX_YEAR}?`,
      a: `${lakhText(12.75)} of salary. The ${inr(STANDARD_DEDUCTION.new)} standard deduction brings it to ₹12 lakh of taxable income, and the Section 87A rebate cancels the tax up to that level.`,
    },
    {
      q: 'How much in deductions do I need for the old regime to be better?',
      a: `It depends on salary. At ${lakhText(15)} you need about ${lakhs(at(15).breakEven ?? 0)} of deductions beyond the standard deduction; at ${lakhText(20)}, about ${lakhs(at(20).breakEven ?? 0)}; from ${lakhText(25)} upwards, about ${lakhs(at(25).breakEven ?? 0)}. The table lists every level.`,
    },
    {
      q: 'What counts as a deduction here?',
      a: 'Everything the old regime allows on top of the standard deduction: Section 80C (up to ₹1.5 lakh), 80D health insurance, NPS under 80CCD(1B), home-loan interest under Section 24(b), and exempt HRA or LTA.',
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Income tax', item: `${SITE}/income-tax/` },
        { '@type': 'ListItem', position: 3, name: 'Old vs new regime', item: `${SITE}${URL_PATH}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/income-tax/" className="hover:underline">Income tax</Link> › <span>Old vs new regime</span>
      </nav>
      <h1 className="text-3xl font-bold mb-4">Old vs new tax regime at every salary ({DEFAULT_TAX_YEAR})</h1>
      <p className="text-lg mb-4">
        For each salary from ₹4 lakh to ₹50 lakh, this table shows the tax under the new regime, the tax under the old regime at four common
        levels of deductions, and the <strong>break-even</strong>: the deductions you need, beyond the standard deduction, before the old regime
        costs less.
      </p>

      <h2 className="text-2xl font-semibold mb-3">What the numbers show</h2>
      <ul className="list-disc pl-6 space-y-2 mb-8">
        <li>No tax in the new regime up to a salary of {lakhText(12.75)}. The old regime only matches that with large deductions.</li>
        <li>
          The old regime is hardest to justify just above the rebate limit: at {lakhText(peak.lakh)} you need {lakhs(peak.breakEven ?? 0)} of
          deductions to break even.
        </li>
        {highFlat && (
          <li>
            From {lakhText(25)} upwards the break-even stays at about {lakhs(at(25).breakEven ?? 0)}, because both regimes tax the top band at 30%.
          </li>
        )}
        <li>
          With 80C and 80D alone ({inr(OLD_REGIME_LEVELS[2].amount)}), the old regime never costs less than the new one at any salary in the table.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">The table</h2>
      <p className="mb-3 text-sm text-slate-600">
        Annual tax including surcharge and 4% cess, for a salaried person below 60 with no other income. Standard deduction {inr(STANDARD_DEDUCTION.new)} (new)
        and {inr(STANDARD_DEDUCTION.old)} (old). Rules as of {RULES_AS_OF}.
      </p>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr>
              <th className="text-left p-2">Salary</th>
              <th className="text-right p-2">New regime</th>
              {OLD_REGIME_LEVELS.map((l) => (
                <th key={l.amount} className="text-right p-2">Old: {l.label}</th>
              ))}
              <th className="text-right p-2">Break-even deductions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.lakh} className="border-t">
                <td className="p-2">
                  {SCENARIO_LAKHS.includes(r.lakh) ? (
                    <Link href={`/income-tax/${scenarioSlug(r.lakh)}/`} className="text-blue-700 hover:underline">{lakhText(r.lakh)}</Link>
                  ) : (
                    lakhText(r.lakh)
                  )}
                </td>
                <td className="text-right p-2 font-medium">{inr(r.newTax)}</td>
                {r.oldTax.map((t, i) => (
                  <td key={i} className={`text-right p-2 ${t < r.newTax ? 'text-green-700 font-medium' : ''}`}>{inr(t)}</td>
                ))}
                <td className="text-right p-2">{r.newTax === 0 && r.oldTax[0] === 0 ? 'No tax either way' : r.breakEven === null ? '—' : lakhs(r.breakEven)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-10 text-sm text-slate-600">Green marks an old-regime figure lower than the new-regime tax. Break-even is rounded up to the next ₹1,000.</p>

      <h2 className="text-2xl font-semibold mb-3">Check your own numbers</h2>
      <p className="mb-8">
        Your deductions won&apos;t match a row exactly. Enter your own salary and deductions in the{' '}
        <Link href="/calculators/income-tax-regime-comparison-calculator/" className="text-blue-700 hover:underline">old vs new regime calculator</Link> or
        the full <Link href="/tools/income-tax-calculator/" className="text-blue-700 hover:underline">income tax calculator</Link>. Slabs and rules
        are on the <Link href="/income-tax/" className="text-blue-700 hover:underline">income tax hub</Link>.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Questions</h2>
      <div className="space-y-4 mb-10">
        {faqs.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-slate-600">
        Computed by MoneyCal from the slabs, rebate and surcharge in the Finance Act 2025, unchanged for {DEFAULT_TAX_YEAR}. Figures are for
        illustration; check your case with the Income Tax Department&apos;s calculator or a tax adviser before filing. You may cite or reproduce this
        table with a link to this page.
      </p>
    </main>
  );
}
