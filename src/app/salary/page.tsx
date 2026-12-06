import type { Metadata } from 'next';
import Link from 'next/link';
import { allCtcScenarios, ctcSlug, CTC_ASSUMPTIONS } from '@/lib/salary/ctcScenarios';
import { lakhText } from '@/lib/tax/salaryScenarios';
import { DEFAULT_TAX_YEAR } from '@/lib/tax/incomeTax';

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export const metadata: Metadata = {
  title: `Salary Calculators: CTC to In-Hand, Gratuity and Pay Commission (${DEFAULT_TAX_YEAR})`,
  description: `Monthly in-hand salary for CTCs from ₹3 lakh to ₹50 lakh under both tax regimes, plus CTC, gratuity, EPF, 8th Pay Commission and DA arrears calculators.`,
  alternates: { canonical: `${SITE}/salary/` },
};

const TOOLS = [
  { href: '/calculators/ctc-calculator/', name: 'CTC to in-hand calculator', note: 'Your own salary structure, bonus and regime' },
  { href: '/calculators/salary-calculator/', name: 'Salary calculator', note: 'Gross, deductions and net pay' },
  { href: '/tools/income-tax-calculator/', name: 'Income tax calculator', note: 'Tax on salary under both regimes' },
  { href: '/calculators/hra-exemption-calculator/', name: 'HRA exemption calculator', note: 'Exempt HRA under the old regime' },
  { href: '/calculators/gratuity-calculator/', name: 'Gratuity calculator', note: 'Payout after five or more years' },
  { href: '/calculators/epf-calculator/', name: 'EPF calculator', note: 'PF balance at retirement' },
  { href: '/calculators/8th-pay-commission-calculator/', name: '8th Pay Commission calculator', note: 'Central government pay' },
  { href: '/calculators/da-arrears-calculator/', name: 'DA arrears calculator', note: 'Arrears after a DA revision' },
];

export default function Page() {
  const scenarios = allCtcScenarios();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Salary', item: `${SITE}/salary/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Salary</span></nav>
      <h1 className="text-3xl font-bold mb-4">Salary in India: CTC, in-hand pay and calculators ({DEFAULT_TAX_YEAR})</h1>
      <p className="text-lg mb-8">
        Your CTC includes the employer&apos;s PF contribution and gratuity, which are not paid monthly. From the gross salary that remains, employee PF,
        professional tax and income tax are deducted to give your in-hand pay. The table shows the result for common CTCs.
      </p>

      <h2 className="text-2xl font-semibold mb-3">In-hand salary by CTC</h2>
      <p className="mb-3 text-sm text-slate-600">
        Basic {CTC_ASSUMPTIONS.basicPercent}% of gross, PF on full basic, gratuity in CTC, professional tax {inr(CTC_ASSUMPTIONS.professionalTax)} a month, no variable pay.
      </p>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">CTC</th><th className="text-right p-2">In-hand / month (new regime)</th><th className="text-right p-2">In-hand / month (old regime)</th><th className="text-right p-2">Tax / year (new)</th></tr>
          </thead>
          <tbody>
            {scenarios.map((s) => (
              <tr key={s.lakh} className="border-t">
                <td className="p-2"><Link href={`/salary/${ctcSlug(s.lakh)}/`} className="text-blue-700 hover:underline">{lakhText(s.lakh)}</Link></td>
                <td className="text-right p-2">{inr(s.newRegime.monthlyInHand)}</td>
                <td className="text-right p-2">{inr(s.oldRegime.monthlyInHand)}</td>
                <td className="text-right p-2">{inr(s.newRegime.annualTds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Salary calculators</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {TOOLS.map((t) => (
          <li key={t.href} className="border border-slate-200 rounded-xl p-4 hover:shadow">
            <Link href={t.href} className="font-semibold text-blue-700 hover:underline">{t.name}</Link>
            <p className="text-sm text-slate-600">{t.note}</p>
          </li>
        ))}
      </ul>

      <p className="mb-10">
        For tax on a given gross salary, slab by slab, see <Link href="/income-tax/" className="text-blue-700 underline">income tax by salary</Link>.
      </p>

      <p className="text-xs text-slate-500 border-t pt-4">
        Income tax uses {DEFAULT_TAX_YEAR} rules. Professional tax varies by state, and many employers cap PF at the ₹15,000 wage ceiling. Figures are computed and are not tax advice.
      </p>
    </main>
  );
}
