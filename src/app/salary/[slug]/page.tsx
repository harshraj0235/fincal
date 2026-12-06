import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CTC_LAKHS, CTC_ASSUMPTIONS, buildCtcScenario, ctcSlug, lakhFromCtcSlug } from '@/lib/salary/ctcScenarios';
import { lakhText, STANDARD_DEDUCTION } from '@/lib/tax/salaryScenarios';

// Only the listed CTCs exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CTC_LAKHS.map((l) => ({ slug: ctcSlug(l) }));
}

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lakh = lakhFromCtcSlug(slug);
  if (lakh === undefined) return {};
  const s = buildCtcScenario(lakh);
  const url = `${SITE}/salary/${slug}/`;
  const title = `${lakhText(lakh)} CTC In-Hand Salary per Month, ${s.year}`;
  const description = `In-hand salary on a ${lakhText(lakh)} CTC: about ${inr(s.newRegime.monthlyInHand)} a month under the new tax regime and ${inr(s.oldRegime.monthlyInHand)} under the old. Monthly breakdown of PF, gratuity, professional tax and TDS.`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lakh = lakhFromCtcSlug(slug);
  if (lakh === undefined) notFound();
  const s = buildCtcScenario(lakh);
  const n = s.newRegime;
  const o = s.oldRegime;
  const idx = CTC_LAKHS.indexOf(lakh);
  const prev = CTC_LAKHS[idx - 1];
  const next = CTC_LAKHS[idx + 1];
  const url = `${SITE}/salary/${slug}/`;
  const better = n.monthlyInHand > o.monthlyInHand ? 'new' : n.monthlyInHand < o.monthlyInHand ? 'old' : 'same';

  const faqs = [
    {
      q: `What is the in-hand salary for ${lakhText(lakh)} CTC?`,
      a: `About ${inr(n.monthlyInHand)} a month (${inr(n.annualInHand)} a year) under the new tax regime, after employee PF of ${inr(n.monthlyEmployeePf)}, professional tax of ${inr(n.monthlyPt)} and TDS of ${inr(n.monthlyTds)} a month. This assumes basic pay is 50% of gross, PF on full basic, gratuity inside CTC and no variable pay.`,
    },
    {
      q: `How much tax is deducted on a ${lakhText(lakh)} CTC?`,
      a: n.annualTds === 0
        ? `No income tax under the new regime: taxable salary is ${inr(n.annualGross - STANDARD_DEDUCTION.new)}, which is within the ₹12 lakh limit for the section 87A rebate. Under the old regime it is ${inr(o.annualTds)} a year.`
        : `${inr(n.annualTds)} a year (${inr(n.monthlyTds)} a month) under the new regime, and ${inr(o.annualTds)} a year under the old regime with only PF and professional tax as deductions.`,
    },
    {
      q: 'Why is in-hand salary lower than CTC divided by 12?',
      a: `CTC includes the employer's PF contribution (${inr(n.annualEmployerPf)} a year here) and gratuity provision (${inr(n.annualGratuity)}), which you do not receive monthly. Employee PF, professional tax and income tax are then deducted from gross salary.`,
    },
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Salary', item: `${SITE}/salary/` },
        { '@type': 'ListItem', position: 3, name: `${lakhText(lakh)} CTC in-hand`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  const rows: [string, number, number][] = [
    ['CTC', s.annualCtc / 12, s.annualCtc / 12],
    ['Employer PF (12% of basic, part of CTC)', -n.annualEmployerPf / 12, -o.annualEmployerPf / 12],
    ['Gratuity provision (4.81% of basic, part of CTC)', -n.annualGratuity / 12, -o.annualGratuity / 12],
    ['Gross salary', n.monthlyGross, o.monthlyGross],
    ['Employee PF (12% of basic)', -n.monthlyEmployeePf, -o.monthlyEmployeePf],
    ['Professional tax', -n.monthlyPt, -o.monthlyPt],
    ['Income tax (TDS)', -n.monthlyTds, -o.monthlyTds],
    ['In-hand salary', n.monthlyInHand, o.monthlyInHand],
  ];
  const fmt = (v: number) => (v < 0 ? `− ${inr(-v)}` : inr(v));

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/salary/" className="hover:underline">Salary</Link> › <span>{lakhText(lakh)} CTC in-hand</span>
      </nav>

      <h1 className="text-3xl font-bold mb-4">In-hand salary for {lakhText(lakh)} CTC ({s.year})</h1>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
        <p className="text-lg">
          On a {lakhText(lakh)} CTC your in-hand salary is about <strong>{inr(n.monthlyInHand)} a month</strong> under the new tax regime
          {' '}({(s.inHandShare * 100).toFixed(1)}% of CTC), or {inr(o.monthlyInHand)} under the old regime.{' '}
          {better === 'same' ? 'Both regimes give the same take-home.' : `The ${better} regime gives ${inr(Math.abs(n.monthlyInHand - o.monthlyInHand))} more a month with these deductions.`}
        </p>
        <p className="text-sm text-slate-600 mt-3">
          Assumes basic pay is {CTC_ASSUMPTIONS.basicPercent}% of gross salary, employer PF and gratuity are included in CTC, professional tax of {inr(CTC_ASSUMPTIONS.professionalTax)} a month, and no variable pay.
          Old regime counts only employee PF (80C) and professional tax as deductions.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Monthly breakdown</h2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100"><tr><th className="text-left p-2">Per month</th><th className="text-right p-2">New regime</th><th className="text-right p-2">Old regime</th></tr></thead>
          <tbody>
            {rows.map(([k, a, b]) => (
              <tr key={k} className={`border-t ${k === 'In-hand salary' || k === 'Gross salary' ? 'font-semibold bg-slate-50' : ''}`}><td className="p-2">{k}</td><td className="text-right p-2">{fmt(a)}</td><td className="text-right p-2">{fmt(b)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="text-2xl font-semibold mb-3">Yearly totals</h2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100"><tr><th className="text-left p-2">Per year</th><th className="text-right p-2">New regime</th><th className="text-right p-2">Old regime</th></tr></thead>
          <tbody>
            <tr className="border-t"><td className="p-2">Gross salary</td><td className="text-right p-2">{inr(n.annualGross)}</td><td className="text-right p-2">{inr(o.annualGross)}</td></tr>
            <tr className="border-t"><td className="p-2">Basic pay</td><td className="text-right p-2">{inr(n.annualBasic)}</td><td className="text-right p-2">{inr(o.annualBasic)}</td></tr>
            <tr className="border-t"><td className="p-2">Income tax</td><td className="text-right p-2">{inr(n.annualTds)}</td><td className="text-right p-2">{inr(o.annualTds)}</td></tr>
            <tr className="border-t font-semibold bg-slate-50"><td className="p-2">In-hand</td><td className="text-right p-2">{inr(n.annualInHand)}</td><td className="text-right p-2">{inr(o.annualInHand)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mb-8">
        Your PF and gratuity are not lost: PF builds up in your EPF account with interest, and gratuity is paid after five years of service.
        Many employers cap PF at 12% of a ₹15,000 monthly wage ceiling instead of full basic; if yours does, your in-hand pay will be higher than shown.
        HRA exemption, 80D, NPS or a home loan can lower old-regime tax further; see the <Link href="/income-tax/" className="text-blue-700 underline">income tax guide</Link>.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <p className="font-semibold mb-1">Different basic pay, a bonus or other deductions?</p>
        <p className="mb-3">Enter your own salary structure in the CTC calculator.</p>
        <Link href="/calculators/ctc-calculator/" className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">Open the CTC to in-hand calculator</Link>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Frequently asked questions</h2>
      <div className="space-y-4 mb-8">
        {faqs.map((f) => <div key={f.q}><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>)}
      </div>

      <h2 className="text-2xl font-semibold mb-3">In-hand salary for other CTCs</h2>
      <div className="flex justify-between mb-4 text-sm">
        {prev !== undefined ? <Link className="text-blue-700 hover:underline" href={`/salary/${ctcSlug(prev)}/`}>← {lakhText(prev)} CTC</Link> : <span />}
        {next !== undefined ? <Link className="text-blue-700 hover:underline" href={`/salary/${ctcSlug(next)}/`}>{lakhText(next)} CTC →</Link> : <span />}
      </div>
      <ul className="flex flex-wrap gap-2 mb-8">
        {CTC_LAKHS.filter((l) => l !== lakh).map((l) => (
          <li key={l}><Link className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100" href={`/salary/${ctcSlug(l)}/`}>{lakhText(l)}</Link></li>
        ))}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        Income tax uses {s.year} rules (Income-tax Act as amended by the Finance Act 2025; unchanged by Budget 2026), including the ₹75,000 standard deduction and 4% cess.
        Professional tax varies by state. Figures are computed, rounded to the rupee, and are not tax advice.
      </p>
    </main>
  );
}
