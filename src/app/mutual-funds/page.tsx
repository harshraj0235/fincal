import type { Metadata } from 'next';
import Link from 'next/link';
import { buildLumpsumScenario, buildSipScenario, lakhAmount, LUMPSUM_LAKHS, lumpsumSlug, REF, rupees as inr, SIP_AMOUNTS, sipSlug } from '@/lib/finance/mfScenarios';

const SITE = 'https://moneycal.in';

export const metadata: Metadata = {
  title: 'Mutual Fund Calculators and SIP Tables: SIP, Step-up, Lump Sum and SWP',
  description: `What a monthly SIP from ₹500 to ₹50,000 or a lump sum from ₹1 lakh to ₹25 lakh could grow to at assumed returns, plus SIP, step-up SIP, lump sum and SWP calculators.`,
  alternates: { canonical: `${SITE}/mutual-funds/` },
};

const TOOLS = [
  { href: '/calculators/sip-calculator/', name: 'SIP calculator', note: 'Monthly SIP value at any return' },
  { href: '/calculators/step-up-sip-calculator/', name: 'Step-up SIP calculator', note: 'Raise your SIP every year' },
  { href: '/tools/lumpsum-calculator/', name: 'Lump sum calculator', note: 'One-time investment growth' },
  { href: '/calculators/swp-calculator/', name: 'SWP calculator', note: 'Monthly withdrawals from a corpus' },
  { href: '/calculators/inflation-adjusted-sip-calculator/', name: 'Inflation-adjusted SIP', note: 'Value in today’s money' },
  { href: '/calculators/mutual-fund-returns-calculator/', name: 'Mutual fund returns calculator', note: 'Returns on an existing investment' },
];

const GUIDES = [
  { href: '/learn/investing/mutual-funds-guide/', name: 'Mutual funds: SIP, NAV and expense ratio' },
  { href: '/learn/investing/sipmastery/', name: 'SIP strategy for long-term wealth' },
  { href: '/learn/investing/tax-on-investments/', name: 'How mutual fund gains are taxed' },
];

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Mutual funds', item: `${SITE}/mutual-funds/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Mutual funds</span></nav>
      <h1 className="text-3xl font-bold mb-4">Mutual funds: SIP and lump sum growth tables</h1>
      <p className="text-lg mb-4">
        A SIP invests a fixed amount every month; a lump sum invests once. Both grow by compounding, so time matters as much as the amount.
        The tables below use an assumed {REF.returnPct}% a year over {REF.years} years. Each page also shows 8% to 14% and periods from 3 to 30 years.
      </p>
      <p className="text-sm text-slate-600 mb-8">Mutual fund returns are not guaranteed and vary from year to year. These are illustrations, not forecasts.</p>

      <h2 className="text-2xl font-semibold mb-3">Monthly SIP after {REF.years} years</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100"><tr><th className="text-left p-2">SIP</th><th className="text-right p-2">Invested</th><th className="text-right p-2">Value at {REF.returnPct}%</th><th className="text-right p-2">With {REF.stepUpPct}% yearly step-up</th></tr></thead>
          <tbody>
            {SIP_AMOUNTS.map((a) => {
              const s = buildSipScenario(a);
              return (
                <tr key={a} className="border-t">
                  <td className="p-2"><Link href={`/mutual-funds/${sipSlug(a)}/`} className="text-blue-700 hover:underline">{inr(a)} / month</Link></td>
                  <td className="text-right p-2">{inr(s.invested)}</td>
                  <td className="text-right p-2">{inr(s.value)}</td>
                  <td className="text-right p-2">{inr(s.stepUp.value)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Lump sum after {REF.years} years</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100"><tr><th className="text-left p-2">Invested once</th><th className="text-right p-2">Value at {REF.returnPct}%</th><th className="text-right p-2">Monthly SIP needed for the same value</th></tr></thead>
          <tbody>
            {LUMPSUM_LAKHS.map((l) => {
              const s = buildLumpsumScenario(l);
              return (
                <tr key={l} className="border-t">
                  <td className="p-2"><Link href={`/mutual-funds/${lumpsumSlug(l)}/`} className="text-blue-700 hover:underline">{lakhAmount(l)}</Link></td>
                  <td className="text-right p-2">{inr(s.value)}</td>
                  <td className="text-right p-2">{inr(s.equivalentSip)}</td>
                </tr>
              );
            })}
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

      <p className="mb-10">
        Investing for retirement? See <Link href="/retirement/" className="text-blue-700 underline">the corpus you need by monthly expense and age</Link>.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Guides</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        {GUIDES.map((g) => <li key={g.href}><Link href={g.href} className="text-blue-700 hover:underline">{g.name}</Link></li>)}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">Computed with the same formulas as the SIP and lump sum calculators. Figures ignore tax on gains. Not investment advice.</p>
    </main>
  );
}
