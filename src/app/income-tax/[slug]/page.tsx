import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SCENARIO_LAKHS, buildScenario, lakhFromSlug, lakhText, scenarioSlug, STANDARD_DEDUCTION } from '@/lib/tax/salaryScenarios';

// Only the listed amounts exist; anything else is a 404 (no auto-generated doorway pages).
export const dynamicParams = false;

export function generateStaticParams() {
  return SCENARIO_LAKHS.map((l) => ({ slug: scenarioSlug(l) }));
}

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

function summary(lakh: number) {
  const s = buildScenario(lakh);
  const oldNone = s.old[0].result.totalTax;
  const oldMax = s.old[s.old.length - 1];
  const be = s.breakEvenDeductions;
  const regimeLine =
    s.newRegime.totalTax === 0
      ? oldNone === 0
        ? 'You pay no tax under either regime.'
        : `The new regime is the better choice: the old regime only reaches zero tax with ${inr(be ?? 0)} of deductions.`
      : be === null
        ? 'The new regime costs less at any level of deductions.'
        : `The old regime costs the same or less only if your deductions are at least ${inr(be)}.`;
  return { s, oldNone, oldMax, be, regimeLine };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lakh = lakhFromSlug(slug);
  if (lakh === undefined) return {};
  const { s, oldNone } = summary(lakh);
  const url = `${SITE}/income-tax/${slug}/`;
  const title = `Income Tax on ${lakhText(lakh)} Salary, ${s.year}: New vs Old Regime`;
  const description = `Tax on a ${lakhText(lakh)} salary in ${s.year}: ${inr(s.newRegime.totalTax)} under the new regime and ${inr(oldNone)} under the old regime with no deductions. Slab-by-slab working, monthly TDS and break-even deductions.`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lakh = lakhFromSlug(slug);
  if (lakh === undefined) notFound();
  const { s, oldNone, oldMax, be, regimeLine } = summary(lakh);
  const n = s.newRegime;
  const idx = SCENARIO_LAKHS.indexOf(lakh);
  const prev = SCENARIO_LAKHS[idx - 1];
  const next = SCENARIO_LAKHS[idx + 1];
  const url = `${SITE}/income-tax/${slug}/`;

  const faqs = [
    {
      q: `How much income tax do I pay on a ${lakhText(lakh)} salary in ${s.year}?`,
      a: `${inr(n.totalTax)} under the new regime, including 4% cess. Taxable income is ${inr(n.taxableIncome)} after the ${inr(n.standardDeduction)} standard deduction. Under the old regime it is ${inr(oldNone)} with no deductions and ${inr(oldMax.result.totalTax)} with ${inr(oldMax.amount)} of deductions.`,
    },
    { q: `Is the old or new regime better for a ${lakhText(lakh)} salary?`, a: regimeLine },
    {
      q: `What is the monthly TDS on a ${lakhText(lakh)} salary?`,
      a: `About ${inr(s.monthlyTds)} a month under the new regime, if your employer spreads the tax evenly over 12 months.`,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Income tax', item: `${SITE}/income-tax/` },
        { '@type': 'ListItem', position: 3, name: `Tax on ${lakhText(lakh)} salary`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const steps: [string, number | string][] = [
    ['Gross salary', inr(s.salary)],
    ['Standard deduction', `− ${inr(n.standardDeduction)}`],
    ['Taxable income', inr(n.taxableIncome)],
    ['Tax as per slabs', inr(n.slabTax)],
    ['Rebate u/s 87A (incl. marginal relief)', `− ${inr(n.rebate87A)}`],
    ['Surcharge', inr(n.surcharge)],
    ['Health and education cess (4%)', inr(n.cess)],
    ['Total tax', inr(n.totalTax)],
    ['Effective rate on gross salary', pct(n.effectiveRate)],
  ];

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/income-tax/" className="hover:underline">Income tax</Link> › <span>Tax on {lakhText(lakh)} salary</span>
      </nav>

      <h1 className="text-3xl font-bold mb-4">Income tax on a {lakhText(lakh)} salary ({s.year})</h1>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
        <p className="text-lg">
          On a {lakhText(lakh)} salary you pay <strong>{inr(n.totalTax)}</strong> under the new regime
          {n.totalTax > 0 ? <> (about {inr(s.monthlyTds)} a month in TDS)</> : null}. Under the old regime you pay{' '}
          <strong>{inr(oldNone)}</strong> with no deductions, or {inr(oldMax.result.totalTax)} with {inr(oldMax.amount)} of deductions. {regimeLine}
        </p>
        <p className="text-sm text-slate-600 mt-3">
          Resident individual under 60, salary as the only income, {s.year} (AY {s.year === 'FY 2026-27' ? '2027-28' : '2026-27'}). Rules as of {s.rulesAsOf}.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-3">New regime vs old regime</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">Regime and deductions</th><th className="text-right p-2">Taxable income</th><th className="text-right p-2">Total tax</th><th className="text-right p-2">Per month</th></tr>
          </thead>
          <tbody>
            <tr className="border-t font-medium"><td className="p-2">New regime (default)</td><td className="text-right p-2">{inr(n.taxableIncome)}</td><td className="text-right p-2">{inr(n.totalTax)}</td><td className="text-right p-2">{inr(n.totalTax / 12)}</td></tr>
            {s.old.map((o) => (
              <tr key={o.amount} className="border-t"><td className="p-2">Old regime: {o.label}</td><td className="text-right p-2">{inr(o.result.taxableIncome)}</td><td className="text-right p-2">{inr(o.result.totalTax)}</td><td className="text-right p-2">{inr(o.result.totalTax / 12)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-8">
        {be === null
          ? 'No amount of deductions up to your salary makes the old regime cheaper.'
          : be === 0
            ? 'Both regimes give the same result at this salary.'
            : <>Break-even: the old regime costs the same or less once your total old-regime deductions (80C, 80D, HRA exemption, home-loan interest and others, after their limits) reach <strong>{inr(be)}</strong>.</>}{' '}
        The old regime also uses a lower standard deduction ({inr(STANDARD_DEDUCTION.old)} against {inr(STANDARD_DEDUCTION.new)}).
      </p>

      <h2 className="text-2xl font-semibold mb-3">How the new-regime tax is worked out</h2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border border-slate-200">
          <tbody>
            {steps.map(([k, v]) => (
              <tr key={k} className={`border-t ${k === 'Total tax' ? 'font-semibold bg-slate-50' : ''}`}><td className="p-2">{k}</td><td className="text-right p-2">{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      {s.newSlabs.length > 0 && (
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-slate-200">
            <thead className="bg-slate-100"><tr><th className="text-left p-2">Slab</th><th className="text-right p-2">Income in slab</th><th className="text-right p-2">Rate</th><th className="text-right p-2">Tax</th></tr></thead>
            <tbody>
              {s.newSlabs.map((r) => (
                <tr key={r.label} className="border-t"><td className="p-2">₹{r.label}</td><td className="text-right p-2">{inr(r.amount)}</td><td className="text-right p-2">{r.rate}%</td><td className="text-right p-2">{inr(r.tax)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mb-8">
        {n.rebate87A > 0 && n.totalTax === 0 && <>Taxable income is within ₹12 lakh, so the section 87A rebate cancels the slab tax. </>}
        {n.rebate87A > 0 && n.totalTax > 0 && <>Taxable income is just above ₹12 lakh, so marginal relief limits the tax to the income above ₹12 lakh. </>}
        The next ₹10,000 of salary would add {inr(s.nextTenThousand)} of tax under the new regime.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <p className="font-semibold mb-1">Have other income, HRA or a different age band?</p>
        <p className="mb-3">Enter your own figures in the calculator for an exact result under both regimes.</p>
        <Link href="/tools/income-tax-calculator/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">Open the income tax calculator</Link>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Frequently asked questions</h2>
      <div className="space-y-4 mb-8">
        {faqs.map((f) => (
          <div key={f.q}><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mb-3">Tax on other salaries</h2>
      <div className="flex justify-between mb-4 text-sm">
        {prev !== undefined ? <Link className="text-blue-700 hover:underline" href={`/income-tax/${scenarioSlug(prev)}/`}>← {lakhText(prev)}</Link> : <span />}
        {next !== undefined ? <Link className="text-blue-700 hover:underline" href={`/income-tax/${scenarioSlug(next)}/`}>{lakhText(next)} →</Link> : <span />}
      </div>
      <ul className="flex flex-wrap gap-2 mb-8">
        {SCENARIO_LAKHS.filter((l) => l !== lakh).map((l) => (
          <li key={l}><Link className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100" href={`/income-tax/${scenarioSlug(l)}/`}>{lakhText(l)}</Link></li>
        ))}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        Source: slab rates, rebate and standard deduction under the Income-tax Act as amended by the Finance Act 2025; Budget 2026 left them unchanged for {s.year}. Check current rules at{' '}
        <a href="https://www.incometaxindia.gov.in" rel="noopener" className="underline">incometaxindia.gov.in</a>. Figures are computed, rounded to the rupee, and are not tax advice.
      </p>
    </main>
  );
}
