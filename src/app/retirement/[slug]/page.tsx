import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allRetirementPages, big, buildRetirementScenario, EXPENSES, expenseSlug, expenseText, parseRetirementSlug, REF, rupees as inr } from '@/lib/finance/retirementScenarios';

// Only the listed expense levels exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allRetirementPages().map((p) => ({ slug: p.slug }));
}

const SITE = 'https://moneycal.in';
const ASSUMPTIONS = `inflation ${REF.inflation}%, ${REF.preRetirementReturn}% a year before retirement, ${REF.postRetirementReturn}% after, money to last to age ${REF.lifeExpectancy}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = parseRetirementSlug(slug);
  if (!p) return {};
  const s = buildRetirementScenario(p.expense);
  const e = expenseText(p.expense);
  const url = `${SITE}/retirement/${slug}/`;
  const title = `Retirement Corpus for ${e} Monthly Expenses: How Much You Need`;
  const description = `To cover ${e} a month of today's expenses from age ${REF.retirementAge} to ${REF.lifeExpectancy}, you need about ${big(s.ref.requiredCorpus)} at retirement, or a ${inr(s.ref.requiredSip)} monthly SIP from age ${REF.currentAge}. Tables by age, retirement age and inflation.`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };
}

const Table = ({ head, rows }: { head: string[]; rows: (string | number)[][] }) => (
  <div className="overflow-x-auto mb-8">
    <table className="w-full text-sm border border-slate-200">
      <thead className="bg-slate-100"><tr>{head.map((h, i) => <th key={h} className={`p-2 ${i ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-t">{r.map((c, j) => <td key={j} className={`p-2 ${j ? 'text-right' : ''}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = parseRetirementSlug(slug);
  if (!p) notFound();
  const s = buildRetirementScenario(p.expense);
  const e = expenseText(p.expense);
  const url = `${SITE}/retirement/${slug}/`;
  const faqs = [
    {
      q: `How much corpus do I need to retire with ${e} a month of expenses?`,
      a: `About ${big(s.ref.requiredCorpus)} at age ${REF.retirementAge} if you are ${REF.currentAge} now. In ${s.ref.yearsToRetirement} years, ${e} of today's spending will cost ${inr(s.ref.futureMonthlyExpense)} a month at ${REF.inflation}% inflation; the corpus pays that, rising with inflation, until age ${REF.lifeExpectancy}, while earning ${REF.postRetirementReturn}% a year.`,
    },
    {
      q: `What SIP do I need to build it?`,
      a: `${inr(s.ref.requiredSip)} a month from age ${REF.currentAge}, if it earns ${REF.preRetirementReturn}% a year. Starting at 25 needs ${inr(s.byAge[0].requiredSip)}; starting at 45 needs ${inr(s.byAge[4].requiredSip)}. Existing savings, EPF and NPS balances reduce the amount.`,
    },
    {
      q: 'What if inflation is higher?',
      a: `At ${s.byInflation[2].inflation}% inflation the corpus needed rises to ${big(s.byInflation[2].requiredCorpus)}; at ${s.byInflation[0].inflation}% it is ${big(s.byInflation[0].requiredCorpus)}.`,
    },
  ];
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Retirement', item: `${SITE}/retirement/` },
        { '@type': 'ListItem', position: 3, name: `Corpus for ${e} a month`, item: url },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/retirement/" className="hover:underline">Retirement</Link> › <span>Corpus for {e} a month</span>
      </nav>
      <h1 className="text-3xl font-bold mb-4">Retirement corpus for {e} a month of expenses</h1>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
        <p className="text-lg">
          To keep spending {e} a month in today&apos;s money from age {REF.retirementAge} to {REF.lifeExpectancy}, you need about <strong>{big(s.ref.requiredCorpus)}</strong> when you retire.
          At {REF.currentAge}, that takes a monthly SIP of <strong>{inr(s.ref.requiredSip)}</strong>.
        </p>
        <p className="text-sm text-slate-600 mt-2">Assumes {ASSUMPTIONS}. Returns are not guaranteed.</p>
      </div>

      <h2 className="text-2xl font-semibold mb-3">By your age today (retiring at {REF.retirementAge})</h2>
      <p className="mb-3">Starting later means a smaller corpus in rupees (fewer years of inflation before you retire), but far less time for it to grow, so the monthly SIP rises sharply.</p>
      <Table
        head={['Age now', 'Expense at retirement', 'Corpus needed', 'Monthly SIP']}
        rows={s.byAge.map((a) => [a.age, `${inr(a.futureMonthlyExpense)}/month`, big(a.requiredCorpus), inr(a.requiredSip)])}
      />

      <h2 className="text-2xl font-semibold mb-3">By retirement age (age {REF.currentAge} now)</h2>
      <Table
        head={['Retire at', 'Years in retirement', 'Corpus needed', 'Monthly SIP']}
        rows={s.byRetireAge.map((r) => [r.retirementAge, r.yearsInRetirement, big(r.requiredCorpus), inr(r.requiredSip)])}
      />

      <h2 className="text-2xl font-semibold mb-3">If inflation is different</h2>
      <Table head={['Inflation', 'Corpus needed', 'Monthly SIP']} rows={s.byInflation.map((x) => [`${x.inflation}%`, big(x.requiredCorpus), inr(x.requiredSip)])} />

      <h2 className="text-2xl font-semibold mb-3">How this is worked out</h2>
      <ol className="list-decimal pl-6 mb-8 space-y-1">
        <li>Today&apos;s expense is grown by inflation until retirement.</li>
        <li>The corpus is what pays that expense every year, rising with inflation, until age {REF.lifeExpectancy}, while the balance earns {REF.postRetirementReturn}% (a real return of {(((1 + REF.postRetirementReturn / 100) / (1 + REF.inflation / 100) - 1) * 100).toFixed(2)}% after inflation).</li>
        <li>The SIP is the monthly amount that grows to the corpus at {REF.preRetirementReturn}% a year.</li>
      </ol>
      <p className="mb-8">
        Change any assumption, or add savings you already have, in the <Link href="/calculators/retirement-calculator/" className="text-blue-700 underline">retirement calculator</Link>.
      </p>

      <h2 className="text-xl font-semibold mb-2">Other expense levels</h2>
      <ul className="flex flex-wrap gap-2 mb-8">
        {EXPENSES.filter((x) => x !== p.expense).map((x) => (
          <li key={x}><Link href={`/retirement/${expenseSlug(x)}/`} className="inline-block border border-slate-300 rounded-full px-3 py-1 text-sm hover:bg-slate-100">{expenseText(x)} a month</Link></li>
        ))}
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Questions</h2>
      <dl className="mb-8 space-y-4">
        {faqs.map((f) => (<div key={f.q}><dt className="font-semibold">{f.q}</dt><dd>{f.a}</dd></div>))}
      </dl>
      <p className="mb-6"><Link href="/retirement/" className="text-blue-700 underline">Retirement planning: all tables and calculators</Link></p>
      <p className="text-xs text-slate-500 border-t pt-4">Computed with the same formula as the MoneyCal retirement calculator. Illustrations only, not investment advice.</p>
    </main>
  );
}
