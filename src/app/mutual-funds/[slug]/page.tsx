import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  allMfPages, buildLumpsumScenario, buildSipScenario, lakhAmount, LUMPSUM_LAKHS, LUMPSUM_YEARS, lumpsumSlug,
  parseMfSlug, REF, rupees as inr, SIP_AMOUNTS, SIP_YEARS, sipSlug,
} from '@/lib/finance/mfScenarios';

// Only the listed amounts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allMfPages().map((p) => ({ slug: p.slug }));
}

const SITE = 'https://moneycal.in';
const crore = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : `₹${(n / 1e5).toFixed(2)} lakh`);
const RISK = 'Mutual fund returns are not guaranteed and vary from year to year. The returns used here are assumptions for illustration, not a forecast for any fund.';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = parseMfSlug(slug);
  if (!p) return {};
  const url = `${SITE}/mutual-funds/${slug}/`;
  let title: string;
  let description: string;
  if (p.type === 'sip') {
    const s = buildSipScenario(p.amount);
    title = `${inr(p.amount)} SIP per Month: Value After 5 to 30 Years`;
    description = `A ${inr(p.amount)} monthly SIP for ${REF.years} years at an assumed ${REF.returnPct}% grows to ${crore(s.value)} on ${crore(s.invested)} invested. Table for 8% to 14% returns, step-up SIP and inflation-adjusted value.`;
  } else {
    const s = buildLumpsumScenario(p.lakh);
    title = `${lakhAmount(p.lakh)} Lump Sum Investment: Value After 3 to 25 Years`;
    description = `${lakhAmount(p.lakh)} invested once for ${REF.years} years at an assumed ${REF.returnPct}% a year grows to ${crore(s.value)}. Table for 8% to 14% returns, doubling time and the equivalent monthly SIP.`;
  }
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };
}

function Grid({ years, rows }: { years: number[]; rows: { returnPct: number; cells: { years: number; value: number }[] }[] }) {
  return (
    <div className="overflow-x-auto mb-8">
      <table className="w-full text-sm border border-slate-200">
        <thead className="bg-slate-100">
          <tr><th className="text-left p-2">Assumed return</th>{years.map((y) => <th key={y} className="text-right p-2">{y} years</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.returnPct} className="border-t">
              <td className="p-2 font-medium">{r.returnPct}% a year</td>
              {r.cells.map((c) => (
                <td key={c.years} className={`text-right p-2 ${r.returnPct === REF.returnPct && c.years === REF.years ? 'bg-emerald-100 font-semibold' : ''}`}>{inr(c.value)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = parseMfSlug(slug);
  if (!p) notFound();
  const url = `${SITE}/mutual-funds/${slug}/`;
  const isSip = p.type === 'sip';
  const label = isSip ? `${inr(p.amount)} SIP per month` : `${lakhAmount(p.lakh)} lump sum`;

  let body: ReactNode;
  let faqs: { q: string; a: string }[];

  if (p.type === 'sip') {
    const s = buildSipScenario(p.amount);
    const croreLine = s.monthsToCrore === null
      ? `At ${REF.returnPct}%, this SIP does not reach ₹1 crore within 50 years.`
      : `At ${REF.returnPct}%, it reaches ₹1 crore after ${Math.floor(s.monthsToCrore / 12)} years and ${s.monthsToCrore % 12} months.`;
    faqs = [
      { q: `How much will a ${inr(p.amount)} monthly SIP be worth after ${REF.years} years?`, a: `About ${inr(s.value)} at an assumed ${REF.returnPct}% a year, on a total investment of ${inr(s.invested)}. At 10% it would be ${inr(s.grid[1].cells[3].value)}, and at 8% ${inr(s.grid[0].cells[3].value)}.` },
      { q: `How long does a ${inr(p.amount)} SIP take to reach ₹1 crore?`, a: croreLine },
      { q: `What if I increase the SIP by ${REF.stepUpPct}% every year?`, a: `Starting at ${inr(p.amount)} and raising it ${REF.stepUpPct}% a year, you invest ${inr(s.stepUp.invested)} over ${REF.years} years and end with about ${inr(s.stepUp.value)} at ${REF.returnPct}%.` },
    ];
    body = (
      <>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
          <p className="text-lg">
            A {inr(p.amount)} monthly SIP for {REF.years} years grows to about <strong>{inr(s.value)}</strong> at an assumed {REF.returnPct}% a year.
            You invest {inr(s.invested)}; the other <strong>{inr(s.gain)}</strong> is growth. {croreLine}
          </p>
          <p className="text-sm text-slate-600 mt-3">{RISK}</p>
        </div>
        <h2 className="text-2xl font-semibold mb-3">SIP value by return and period</h2>
        <Grid years={SIP_YEARS} rows={s.grid} />
        <h2 className="text-2xl font-semibold mb-3">How the money builds up (at {REF.returnPct}%)</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full text-sm border border-slate-200">
            <thead className="bg-slate-100"><tr><th className="text-left p-2">After</th><th className="text-right p-2">Invested</th><th className="text-right p-2">Value</th><th className="text-right p-2">Growth</th></tr></thead>
            <tbody>
              {s.milestones.map((m) => (
                <tr key={m.years} className="border-t"><td className="p-2">{m.years} years</td><td className="text-right p-2">{inr(m.invested)}</td><td className="text-right p-2">{inr(m.value)}</td><td className="text-right p-2">{inr(m.value - m.invested)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mb-4">
          Growth speeds up with time: in the last five years of a 30-year SIP the value rises more than in the first fifteen. Starting earlier matters more than starting bigger.
        </p>
        <h2 className="text-2xl font-semibold mb-3">Step-up SIP and inflation</h2>
        <ul className="list-disc pl-6 mb-8 space-y-1">
          <li>Raising the SIP by {REF.stepUpPct}% each year ({inr(s.stepUp.invested)} invested in total) gives about <strong>{inr(s.stepUp.value)}</strong> after {REF.years} years, against {inr(s.value)} without a step-up.</li>
          <li>At {REF.inflationPct}% inflation, {inr(s.value)} in {REF.years} years buys what about <strong>{inr(s.real)}</strong> buys today.</li>
        </ul>
      </>
    );
  } else {
    const s = buildLumpsumScenario(p.lakh);
    const d12 = s.doubling.find((d) => d.returnPct === REF.returnPct)!;
    faqs = [
      { q: `What will ${lakhAmount(p.lakh)} become in ${REF.years} years?`, a: `About ${inr(s.value)} at an assumed ${REF.returnPct}% a year, compounded yearly. At 10% it would be ${inr(s.grid[1].cells[4].value)}, and at 8% ${inr(s.grid[0].cells[4].value)}.` },
      { q: `How long does ${lakhAmount(p.lakh)} take to double?`, a: `About ${d12.years.toFixed(1)} years at ${REF.returnPct}%, ${s.doubling[1].years.toFixed(1)} years at 10% and ${s.doubling[0].years.toFixed(1)} years at 8%.` },
      { q: `Is a lump sum or a SIP better?`, a: `To reach the same ${inr(s.value)} in ${REF.years} years at ${REF.returnPct}%, you would need a monthly SIP of about ${inr(s.equivalentSip)}. A lump sum is invested for longer, but a SIP spreads the risk of investing at a market high.` },
    ];
    body = (
      <>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
          <p className="text-lg">
            {lakhAmount(p.lakh)} invested once grows to about <strong>{inr(s.value)}</strong> in {REF.years} years at an assumed {REF.returnPct}% a year.
            At that rate the money doubles roughly every {d12.years.toFixed(1)} years.
          </p>
          <p className="text-sm text-slate-600 mt-3">{RISK}</p>
        </div>
        <h2 className="text-2xl font-semibold mb-3">Lump sum value by return and period</h2>
        <Grid years={LUMPSUM_YEARS} rows={s.grid} />
        <h2 className="text-2xl font-semibold mb-3">Doubling time</h2>
        <ul className="list-disc pl-6 mb-8 space-y-1">
          {s.doubling.map((d) => <li key={d.returnPct}>At {d.returnPct}% a year: {d.years.toFixed(1)} years</li>)}
          <li>At {REF.inflationPct}% inflation, {inr(s.value)} in {REF.years} years buys what about <strong>{inr(s.real)}</strong> buys today.</li>
        </ul>
      </>
    );
  }

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Mutual funds', item: `${SITE}/mutual-funds/` },
        { '@type': 'ListItem', position: 3, name: label, item: url },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/mutual-funds/" className="hover:underline">Mutual funds</Link> › <span>{label}</span>
      </nav>
      <h1 className="text-3xl font-bold mb-4">{isSip ? `${inr(p.amount)} SIP per month: how much will it grow?` : `${lakhAmount(p.lakh)} lump sum investment: how much will it grow?`}</h1>
      {body}

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <p className="font-semibold mb-1">Try your own amount, period and return</p>
        <Link href={isSip ? '/calculators/sip-calculator/' : '/tools/lumpsum-calculator/'} className="inline-block mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">
          Open the {isSip ? 'SIP' : 'lump sum'} calculator
        </Link>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Frequently asked questions</h2>
      <div className="space-y-4 mb-8">
        {faqs.map((f) => <div key={f.q}><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>)}
      </div>

      <h2 className="text-2xl font-semibold mb-3">Other amounts</h2>
      <ul className="flex flex-wrap gap-2 mb-3">
        {SIP_AMOUNTS.filter((a) => !(isSip && p.type === 'sip' && a === p.amount)).map((a) => (
          <li key={a}><Link className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100" href={`/mutual-funds/${sipSlug(a)}/`}>{inr(a)} SIP</Link></li>
        ))}
      </ul>
      <ul className="flex flex-wrap gap-2 mb-8">
        {LUMPSUM_LAKHS.filter((l) => !(p.type === 'lumpsum' && l === p.lakh)).map((l) => (
          <li key={l}><Link className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100" href={`/mutual-funds/${lumpsumSlug(l)}/`}>{lakhAmount(l)} lump sum</Link></li>
        ))}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        {isSip
          ? 'SIP value uses FV = P × ((1 + i)ⁿ − 1) × (1 + i) / i, with i the annual return ÷ 12 and an instalment at the start of each month, the same formula as the SIP calculator.'
          : 'Lump sum value uses FV = P × (1 + r)ⁿ, compounded yearly, the same formula as the lump sum calculator.'}{' '}
        Figures ignore tax on gains and are rounded to the rupee. Not investment advice.
      </p>
    </main>
  );
}
