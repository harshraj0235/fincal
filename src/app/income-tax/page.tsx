import type { Metadata } from 'next';
import Link from 'next/link';
import { slabTable, formatLakh, DEFAULT_TAX_YEAR, RULES_AS_OF, STANDARD_DEDUCTION } from '@/lib/tax/incomeTax';
import { allScenarios, lakhText, scenarioSlug } from '@/lib/tax/salaryScenarios';

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export const metadata: Metadata = {
  title: `Income Tax ${DEFAULT_TAX_YEAR}: Slabs, Calculators and Tax by Salary`,
  description: `Income tax slabs for ${DEFAULT_TAX_YEAR} under the new and old regimes, the ₹12 lakh rebate, tax on salaries from ₹5 lakh to ₹50 lakh, and every MoneyCal tax calculator in one place.`,
  alternates: { canonical: `${SITE}/income-tax/` },
};

const TOOLS = [
  { href: '/tools/income-tax-calculator/', name: 'Income tax calculator', note: 'Both regimes, all age bands, surcharge and cess' },
  { href: '/calculators/income-tax-regime-comparison-calculator/', name: 'Old vs new regime comparison', note: 'Which regime costs less for your deductions' },
  { href: '/calculators/hra-exemption-calculator/', name: 'HRA exemption calculator', note: 'Exempt HRA under the old regime' },
  { href: '/calculators/section-80c-calculator/', name: 'Section 80C calculator', note: 'Use the ₹1.5 lakh limit' },
  { href: '/calculators/advance-tax-calculator/', name: 'Advance tax calculator', note: 'Instalments and due dates' },
  { href: '/calculators/tds-calculator/', name: 'TDS calculator', note: 'TDS on salary and other payments' },
  { href: '/calculators/ctc-calculator/', name: 'CTC to in-hand salary', note: 'Take-home pay after PF and tax' },
  { href: '/calculators/gratuity-calculator/', name: 'Gratuity calculator', note: 'Payout and tax-free limit' },
  { href: '/calculators/capital-gains-tax-calculator/', name: 'Capital gains tax calculator', note: 'LTCG and STCG on shares, funds and property' },
];

const GUIDES = [
  { href: '/learn/taxation-compliance/section-80c-deductions-ppf-elss-insurance-tax-saving-1-5-lakh-india/', name: 'Section 80C deductions explained' },
  { href: '/learn/taxation-compliance/advance-tax-payment-due-dates-calculation-penalty-india/', name: 'Advance tax: due dates and interest' },
  { href: '/learn/taxation-compliance/tds-tax-deducted-at-source-certificate-claim-refund-india/', name: 'TDS: certificates and refunds' },
  { href: '/learn/taxation-compliance/capital-gains-tax-ltcg-stcg-equity-debt-property-india-2025/', name: 'Capital gains tax on equity, debt and property' },
  { href: '/blog/form-26as-annual-tax-statement/', name: 'Form 26AS: your annual tax statement' },
  { href: '/blog/avoid-common-mistakes-filing-income-tax-online-india/', name: 'Common ITR filing mistakes' },
];

function SlabTable({ regime, title }: { regime: 'new' | 'old'; title: string }) {
  const rows = slabTable(DEFAULT_TAX_YEAR, regime);
  return (
    <div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <table className="w-full text-sm border border-slate-200">
        <thead className="bg-slate-100"><tr><th className="text-left p-2">Taxable income</th><th className="text-right p-2">Rate</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.from} className="border-t">
              <td className="p-2">{r.to === Infinity ? `Above ${formatLakh(r.from)}` : `${formatLakh(r.from)} – ${formatLakh(r.to)}`}</td>
              <td className="text-right p-2">{Math.round(r.rate * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  const scenarios = allScenarios();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Income tax', item: `${SITE}/income-tax/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Income tax</span></nav>
      <h1 className="text-3xl font-bold mb-4">Income tax in India, {DEFAULT_TAX_YEAR}</h1>
      <p className="text-lg mb-8">
        Under the new regime, the default, a salaried resident pays no income tax up to {inr(1200000 + STANDARD_DEDUCTION.new)} of salary: the {inr(STANDARD_DEDUCTION.new)} standard deduction
        brings taxable income to ₹12 lakh, and the section 87A rebate cancels the tax up to that point. The old regime keeps deductions such as 80C, 80D and HRA but has higher rates. Rules as of {RULES_AS_OF}.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Tax slabs for {DEFAULT_TAX_YEAR}</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-4">
        <SlabTable regime="new" title="New regime (section 115BAC)" />
        <SlabTable regime="old" title="Old regime (below 60)" />
      </div>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        <li>Standard deduction on salary: {inr(STANDARD_DEDUCTION.new)} (new regime), {inr(STANDARD_DEDUCTION.old)} (old regime).</li>
        <li>Rebate u/s 87A: tax up to ₹60,000 when taxable income is up to ₹12 lakh (new regime); up to ₹12,500 when it is up to ₹5 lakh (old regime).</li>
        <li>Health and education cess: 4% on tax plus surcharge. Surcharge starts above ₹50 lakh of income.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Tax by salary</h2>
      <p className="mb-3">Resident under 60, salary only. Break-even is the total of old-regime deductions at which the old regime costs the same or less.</p>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">Salary</th><th className="text-right p-2">New regime</th><th className="text-right p-2">Old regime, no deductions</th><th className="text-right p-2">Break-even deductions</th></tr>
          </thead>
          <tbody>
            {scenarios.map((s) => (
              <tr key={s.lakh} className="border-t">
                <td className="p-2"><Link href={`/income-tax/${scenarioSlug(s.lakh)}/`} className="text-blue-700 hover:underline">{lakhText(s.lakh)}</Link></td>
                <td className="text-right p-2">{inr(s.newRegime.totalTax)}</td>
                <td className="text-right p-2">{inr(s.old[0].result.totalTax)}</td>
                <td className="text-right p-2">{s.breakEvenDeductions === null ? 'never' : inr(s.breakEvenDeductions)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Tax calculators</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {TOOLS.map((t) => (
          <li key={t.href} className="border border-slate-200 rounded-xl p-4 hover:shadow">
            <Link href={t.href} className="font-semibold text-blue-700 hover:underline">{t.name}</Link>
            <p className="text-sm text-slate-600">{t.note}</p>
          </li>
        ))}
      </ul>

      <p className="mb-10">
        Starting from a CTC offer? See <Link href="/salary/" className="text-blue-700 underline">in-hand salary by CTC</Link>.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Guides</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        {GUIDES.map((g) => <li key={g.href}><Link href={g.href} className="text-blue-700 hover:underline">{g.name}</Link></li>)}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        Source: Income-tax Act as amended by the Finance Act 2025; Budget 2026 left slabs and rates unchanged for {DEFAULT_TAX_YEAR}. Check current rules at{' '}
        <a href="https://www.incometaxindia.gov.in" rel="noopener" className="underline">incometaxindia.gov.in</a>. Figures are computed and are not tax advice.
      </p>
    </main>
  );
}
