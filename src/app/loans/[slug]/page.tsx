import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allLoanPages, amountText, buildLoanScenario, LOAN_KINDS, loanSlug, parseLoanSlug } from '@/lib/finance/loanScenarios';

// Only the listed loans exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allLoanPages().map((p) => ({ slug: p.slug }));
}

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const cap = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = parseLoanSlug(slug);
  if (!p) return {};
  const s = buildLoanScenario(p.kind, p.lakh);
  const url = `${SITE}/loans/${slug}/`;
  const title = `EMI on ${amountText(p.lakh)} ${cap(s.name)}: Table by Rate and Tenure`;
  const description = `EMI on a ${amountText(p.lakh)} ${s.name} is ${inr(s.ref.emi)} a month at ${s.ref.rate}% for ${s.ref.years} years, with ${inr(s.ref.totalInterest)} total interest. EMI table for ${LOAN_KINDS[p.kind].rates[0]}% to ${LOAN_KINDS[p.kind].rates.at(-1)}% and year-by-year repayment.`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = parseLoanSlug(slug);
  if (!p) notFound();
  const s = buildLoanScenario(p.kind, p.lakh);
  const amt = amountText(p.lakh);
  const url = `${SITE}/loans/${slug}/`;
  const siblings = LOAN_KINDS[p.kind].lakhs;

  const faqs = [
    {
      q: `What is the EMI on a ${amt} ${s.name}?`,
      a: `${inr(s.ref.emi)} a month at ${s.ref.rate}% a year for ${s.ref.years} years. You repay ${inr(s.ref.totalPaid)} in total, of which ${inr(s.ref.totalInterest)} is interest. The table above shows other rates and tenures.`,
    },
    {
      q: `How much does a 0.5% lower rate save on a ${amt} ${s.name}?`,
      a: `At ${s.ref.rate - 0.5}% instead of ${s.ref.rate}% over ${s.ref.years} years, total interest falls by ${inr(s.halfPercentSaving)}.`,
    },
    ...(s.prepay
      ? [{
          q: `How much do I save by prepaying ${inr(s.prepay.amount)} after one year?`,
          a: `If you keep the EMI the same, the loan ends ${s.prepay.monthsSaved} months earlier and you pay ${inr(s.prepay.interestSaved)} less interest (at ${s.ref.rate}% for ${s.ref.years} years). RBI rules do not allow banks to charge individuals a prepayment penalty on floating-rate home loans.`,
        }]
      : []),
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Loans', item: `${SITE}/loans/` },
        { '@type': 'ListItem', position: 3, name: `EMI on ${amt} ${s.name}`, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/loans/" className="hover:underline">Loans</Link> › <span>EMI on {amt} {s.name}</span>
      </nav>

      <h1 className="text-3xl font-bold mb-4">EMI on a {amt} {s.name}</h1>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
        <p className="text-lg">
          The EMI on a {amt} {s.name} is <strong>{inr(s.ref.emi)} a month</strong> at {s.ref.rate}% interest for {s.ref.years} years.
          Over the full term you repay {inr(s.ref.totalPaid)}, of which <strong>{inr(s.ref.totalInterest)}</strong> is interest.
        </p>
        <p className="text-sm text-slate-600 mt-3">
          Rates in the tables are examples to compare against, not current lender offers. Your EMI depends on the rate your lender quotes; processing fees and insurance are extra.
        </p>
      </div>

      <h2 className="text-2xl font-semibold mb-3">EMI table by interest rate and tenure</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100">
            <tr><th className="text-left p-2">Rate</th>{s.tenureYears.map((y) => <th key={y} className="text-right p-2">{y} {y === 1 ? 'year' : 'years'}</th>)}</tr>
          </thead>
          <tbody>
            {s.grid.map((row) => (
              <tr key={row.rate} className="border-t">
                <td className="p-2 font-medium">{row.rate}%</td>
                {row.cells.map((c) => (
                  <td key={c.years} className={`text-right p-2 ${row.rate === s.ref.rate && c.years === s.ref.years ? 'bg-emerald-100 font-semibold' : ''}`}>{inr(c.emi)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-8">
        A longer tenure lowers the EMI but raises total interest. At {s.ref.rate}%, a rate just 0.5% lower saves {inr(s.halfPercentSaving)} of interest over {s.ref.years} years.
      </p>

      {s.prepay && (
        <>
          <h2 className="text-2xl font-semibold mb-3">Effect of a prepayment</h2>
          <p className="mb-8">
            Prepaying {inr(s.prepay.amount)} (10% of the loan) after the first year, while keeping the EMI unchanged, ends the loan{' '}
            <strong>{s.prepay.monthsSaved} months earlier</strong> and saves <strong>{inr(s.prepay.interestSaved)}</strong> of interest.
            Try your own amounts in the <Link href="/calculators/prepayment-calculator/" className="text-blue-700 underline">prepayment calculator</Link>.
          </p>
        </>
      )}

      <h2 className="text-2xl font-semibold mb-3">Year-by-year repayment ({s.ref.rate}%, {s.ref.years} years)</h2>
      <div className="overflow-x-auto mb-8">
        <table className="w-full text-sm border border-slate-200">
          <thead className="bg-slate-100"><tr><th className="text-left p-2">Year</th><th className="text-right p-2">Principal paid</th><th className="text-right p-2">Interest paid</th><th className="text-right p-2">Balance at year end</th></tr></thead>
          <tbody>
            {s.ref.rows.map((y) => (
              <tr key={y.year} className="border-t"><td className="p-2">{y.year}</td><td className="text-right p-2">{inr(y.principalPaid)}</td><td className="text-right p-2">{inr(y.interestPaid)}</td><td className="text-right p-2">{inr(y.balance)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <p className="font-semibold mb-1">Have a quote from your lender?</p>
        <p className="mb-3">Enter the exact amount, rate and tenure for your own EMI and schedule.</p>
        <Link href={s.calculator.href} className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">Open the {s.calculator.name}</Link>
      </div>

      <h2 className="text-2xl font-semibold mb-3">Frequently asked questions</h2>
      <div className="space-y-4 mb-8">
        {faqs.map((f) => <div key={f.q}><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>)}
      </div>

      <h2 className="text-2xl font-semibold mb-3">EMI on other {s.name} amounts</h2>
      <ul className="flex flex-wrap gap-2 mb-8">
        {siblings.filter((l) => l !== p.lakh).map((l) => (
          <li key={l}><Link className="block px-3 py-1 rounded-full border border-slate-300 text-sm hover:bg-slate-100" href={`/loans/${loanSlug(p.kind, l)}/`}>{amountText(l)}</Link></li>
        ))}
      </ul>

      <p className="text-xs text-slate-500 border-t pt-4">
        EMI uses the standard reducing-balance formula with monthly rests: EMI = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> − 1), where r is the annual rate ÷ 12 and n is the number of months.
        Figures are computed and rounded to the rupee.
      </p>
    </main>
  );
}
