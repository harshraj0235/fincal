import type { Metadata } from 'next';
import Link from 'next/link';
import { AGES, big, buildRetirementScenario, EXPENSES, expenseSlug, expenseText, REF, rupees as inr } from '@/lib/finance/retirementScenarios';

const SITE = 'https://moneycal.in';

export const metadata: Metadata = {
  title: 'Retirement Planning India: Corpus Needed by Expense and Age, with Calculators',
  description: 'How much money you need to retire in India for monthly expenses from ₹30,000 to ₹2 lakh, and the monthly SIP to build it at every age. Retirement, NPS, EPF, APY and pension calculators.',
  alternates: { canonical: `${SITE}/retirement/` },
};

const TOOLS = [
  { href: '/calculators/retirement-calculator/', name: 'Retirement calculator', note: 'Corpus and SIP for your own numbers' },
  { href: '/calculators/nps-calculator/', name: 'NPS calculator', note: 'Corpus, lump sum and annuity pension' },
  { href: '/calculators/epf-calculator/', name: 'EPF calculator', note: 'Provident fund balance at retirement' },
  { href: '/calculators/apy-calculator/', name: 'Atal Pension Yojana calculator', note: 'Contribution for a fixed pension' },
  { href: '/calculators/pension-calculator/', name: 'Pension calculator', note: 'Monthly pension from a corpus' },
  { href: '/calculators/swp-calculator/', name: 'SWP calculator', note: 'Monthly withdrawals from mutual funds' },
  { href: '/calculators/retirement-scorecard/', name: 'Retirement scorecard', note: 'Check how ready you are' },
];

export default function Page() {
  const rows = EXPENSES.map((e) => ({ e, s: buildRetirementScenario(e) }));
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Retirement', item: `${SITE}/retirement/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Retirement</span></nav>
      <h1 className="text-3xl font-bold mb-4">How much money do you need to retire in India?</h1>
      <p className="text-lg mb-4">
        Start from what you spend each month today. Inflation raises it every year until you retire, and the corpus has to pay it, still rising, for every year after.
        At {REF.inflation}% inflation, spending doubles roughly every 12 years.
      </p>
      <p className="text-sm text-slate-600 mb-8">
        Tables assume retirement at {REF.retirementAge}, money lasting to {REF.lifeExpectancy}, inflation {REF.inflation}%, and returns of {REF.preRetirementReturn}% a year before retirement and {REF.postRetirementReturn}% after. Returns are not guaranteed; these are illustrations.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Corpus needed at {REF.retirementAge}, by monthly expense today</h2>
      <div className="overflow-x-auto mb-4">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">Expense today</th>{AGES.map((a) => <th key={a} className="text-right p-2">Age {a} now</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(({ e, s }) => (
              <tr key={e} className="border-t">
                <td className="p-2"><Link href={`/retirement/${expenseSlug(e)}/`} className="text-blue-700 hover:underline">{expenseText(e)} a month</Link></td>
                {s.byAge.map((a) => <td key={a.age} className="text-right p-2">{big(a.requiredCorpus)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-600 mb-10">The corpus is larger for younger people because their expenses grow for more years before retirement.</p>

      <h2 className="text-2xl font-semibold mb-3">Monthly SIP to build it</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">Expense today</th>{AGES.map((a) => <th key={a} className="text-right p-2">Start at {a}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(({ e, s }) => (
              <tr key={e} className="border-t">
                <td className="p-2">{expenseText(e)} a month</td>
                {s.byAge.map((a) => <td key={a.age} className="text-right p-2">{inr(a.requiredSip)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Calculators</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {TOOLS.map((t) => (
          <li key={t.href} className="border border-slate-200 rounded-xl p-4 hover:shadow">
            <Link href={t.href} className="font-semibold text-blue-700 hover:underline">{t.name}</Link>
            <p className="text-sm text-slate-600">{t.note}</p>
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-3">What counts towards the corpus</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        <li>EPF and PPF balances, NPS (part can be taken as a lump sum at retirement; the rest must buy an annuity), mutual funds and other investments.</li>
        <li>Not your home, unless you plan to sell it. Keep an emergency fund and health insurance separate from the corpus.</li>
        <li>For growth tables of monthly investing, see <Link href="/mutual-funds/" className="text-blue-700 underline">SIP and lump sum tables</Link>.</li>
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">Computed with the same formula as the MoneyCal retirement calculator. Not investment advice.</p>
    </main>
  );
}
