import type { Metadata } from 'next';
import Link from 'next/link';
import { QUARTER, SCHEMES, SOURCE } from '@/data/rates/smallSavings';
import { AMOUNTS, buildMis, buildNsc, buildPpf, buildScss, buildSsy, lakhText, rupees as inr, slugFor } from '@/lib/finance/savingsScenarios';

const SITE = 'https://moneycal.in';

export const metadata: Metadata = {
  title: `Small Savings Scheme Interest Rates, ${QUARTER.split(' (')[0]}: PPF, SSY, SCSS, NSC, MIS`,
  description: `Current interest rates for PPF, Sukanya Samriddhi, SCSS, NSC, Post Office MIS, KVP, time and recurring deposits, with tax treatment and worked maturity tables.`,
  alternates: { canonical: `${SITE}/savings-schemes/` },
};

const GUIDES = [
  { href: '/blog/how-to-open-ppf-account-online-complete-guide/', name: 'How to open a PPF account online' },
  { href: '/blog/kisan-vikas-patra-explained/', name: 'Kisan Vikas Patra explained' },
  { href: '/blog/elss-vs-ppf-tax-saving-comparison/', name: 'ELSS vs PPF for saving tax' },
];

const EXAMPLES = [
  { title: 'PPF, paid every year for 15 years', rows: AMOUNTS.ppf.map((l) => ({ href: slugFor('ppf', l), label: `${lakhText(l)} a year`, value: buildPpf(l).maturity })) },
  { title: 'Sukanya Samriddhi, paid for 15 years, value at 21 years', rows: AMOUNTS.ssy.map((l) => ({ href: slugFor('ssy', l), label: `${lakhText(l)} a year`, value: buildSsy(l).maturity })) },
  { title: 'SCSS, interest every quarter', rows: AMOUNTS.scss.map((l) => ({ href: slugFor('scss', l), label: lakhText(l), value: buildScss(l).quarterly })) },
  { title: 'Post Office MIS, income every month', rows: AMOUNTS.mis.map((l) => ({ href: slugFor('mis', l), label: lakhText(l), value: buildMis(l).monthly })) },
  { title: 'NSC, value after 5 years', rows: AMOUNTS.nsc.map((l) => ({ href: slugFor('nsc', l), label: lakhText(l), value: buildNsc(l).maturity })) },
];

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Savings schemes', item: `${SITE}/savings-schemes/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Savings schemes</span></nav>
      <h1 className="text-3xl font-black text-slate-950 mb-4 sm:text-4xl">Small savings schemes: interest rates for {QUARTER}</h1>
      <p className="text-lg mb-4">
        The government sets the rates on post office and small savings schemes every quarter. For PPF and Sukanya Samriddhi the new rate applies to your whole balance.
        For SCSS, MIS, NSC, KVP and time deposits, the rate on the day you invest stays fixed for the full term.
      </p>
      <p className="text-sm text-slate-600 mb-8">The next rates apply from 1 January 2027 and are announced near the end of December.</p>

      <h2 className="text-2xl font-black text-slate-950 mb-4">Current rates</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full overflow-hidden rounded-2xl text-sm shadow-sm ring-1 ring-slate-200">
          <thead className="bg-blue-700 text-white">
            <tr><th className="text-left p-2">Scheme</th><th className="text-right p-2">Rate</th><th className="text-left p-2">Interest</th><th className="text-left p-2">Term</th><th className="text-left p-2">Tax</th></tr>
          </thead>
          <tbody>
            {SCHEMES.map((s) => (
              <tr key={s.id} className="border-t border-slate-100 bg-white transition hover:bg-blue-50">
                <td className="p-2">{s.calculator ? <Link href={s.calculator} className="text-blue-700 hover:underline">{s.name}</Link> : s.name}</td>
                <td className="text-right p-2"><span className="rounded-full bg-blue-50 px-2.5 py-1 font-black text-blue-800">{s.rate.toFixed(1)}%</span></td>
                <td className="p-2">{s.compounding}</td>
                <td className="p-2">{s.tenure}</td>
                <td className="p-2">{[s.tax80c ? '80C (old regime)' : '', s.interestTaxFree ? 'interest tax-free' : 'interest taxable'].filter(Boolean).join('; ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-black text-slate-950 mb-4">Worked examples at today&apos;s rates</h2>
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {EXAMPLES.map((e) => (
          <div key={e.title}>
            <h3 className="font-semibold mb-2">{e.title}</h3>
            <ul className="border border-slate-200 rounded-xl divide-y">
              {e.rows.map((r) => (
                <li key={r.href} className="flex justify-between p-3">
                  <Link href={`/savings-schemes/${r.href}/`} className="text-blue-700 hover:underline">{r.label}</Link>
                  <span className="font-semibold">{inr(r.value)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-black text-slate-950 mb-4">Which scheme for what</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        <li><strong>Long-term, tax-free:</strong> PPF (15 years), or Sukanya Samriddhi for a daughter under 10.</li>
        <li><strong>Regular income in retirement:</strong> SCSS pays every quarter (age 60+, up to ₹30 lakh); Post Office MIS pays every month (up to ₹9 lakh single, ₹15 lakh joint).</li>
        <li><strong>Fixed 5-year lump sum:</strong> NSC or the 5-year time deposit; both qualify for 80C under the old regime, and the interest is taxable.</li>
        <li><strong>Monthly saving:</strong> the 5-year recurring deposit. Compare with bank rates in the <Link href="/calculators/rd-calculator/" className="text-blue-700 underline">RD calculator</Link>.</li>
      </ul>
      <p className="mb-10">
        Section 80C deductions only reduce tax under the old regime. Under the new regime, the default, the choice comes down to rate and tax on interest. See <Link href="/income-tax/" className="text-blue-700 underline">income tax slabs and regimes</Link>.
      </p>

      <h2 className="text-2xl font-black text-slate-950 mb-4">Guides</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        {GUIDES.map((g) => <li key={g.href}><Link href={g.href} className="text-blue-700 hover:underline">{g.name}</Link></li>)}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        Source: <a href={SOURCE.url} rel="noopener" className="underline">{SOURCE.name}</a>, {QUARTER}; also published by the{' '}
        <a href={SOURCE.alt.url} rel="noopener" className="underline">{SOURCE.alt.name.split(':')[0]}</a>. Examples assume the rate stays the same. Not investment advice.
      </p>
    </main>
  );
}
