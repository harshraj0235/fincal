import type { Metadata } from 'next';
import Link from 'next/link';
import { amountText, buildLoanScenario, LOAN_KINDS, loanSlug, type LoanKind } from '@/lib/finance/loanScenarios';

const SITE = 'https://moneycal.in';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

export const metadata: Metadata = {
  title: 'Loan EMI Calculators and EMI Tables: Home, Personal and Car Loans',
  description: 'EMI, total interest and repayment schedules for home loans from ₹10 lakh to ₹1 crore, personal loans and car loans, plus EMI, prepayment and affordability calculators.',
  alternates: { canonical: `${SITE}/loans/` },
};

const TOOLS = [
  { href: '/calculators/emi-calculator/', name: 'EMI calculator', note: 'Any loan amount, rate and tenure' },
  { href: '/calculators/home-loan-calculator/', name: 'Home loan calculator', note: 'EMI and amortisation schedule' },
  { href: '/calculators/personal-loan-calculator/', name: 'Personal loan calculator', note: 'EMI and total cost' },
  { href: '/calculators/car-loan-calculator/', name: 'Car loan calculator', note: 'EMI with down payment' },
  { href: '/calculators/prepayment-calculator/', name: 'Prepayment calculator', note: 'Interest and months saved' },
  { href: '/calculators/loan-affordability-calculator/', name: 'Loan affordability calculator', note: 'How much you can borrow' },
];

const SECTIONS: { kind: LoanKind; title: string }[] = [
  { kind: 'home', title: 'Home loan EMI' },
  { kind: 'personal', title: 'Personal loan EMI' },
  { kind: 'car', title: 'Car loan EMI' },
];

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Loans', item: `${SITE}/loans/` },
    ],
  };
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4"><Link href="/" className="hover:underline">Home</Link> › <span>Loans</span></nav>
      <h1 className="text-3xl font-bold mb-4">Loan EMI: tables and calculators</h1>
      <p className="text-lg mb-8">
        Your EMI depends on three things: the amount, the interest rate and the tenure. A longer tenure lowers the EMI but raises the total interest you pay.
        Pick a loan below for its EMI at different rates and tenures and its year-by-year repayment, or use a calculator for your exact quote.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Loan calculators</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {TOOLS.map((t) => (
          <li key={t.href} className="border border-slate-200 rounded-xl p-4 hover:shadow">
            <Link href={t.href} className="font-semibold text-blue-700 hover:underline">{t.name}</Link>
            <p className="text-sm text-slate-600">{t.note}</p>
          </li>
        ))}
      </ul>

      {SECTIONS.map(({ kind, title }) => {
        const k = LOAN_KINDS[kind];
        return (
          <section key={kind} className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">{title}</h2>
            <p className="mb-3 text-sm text-slate-600">At {k.ref.rate}% for {k.ref.years} years (an example rate, not a lender quote).</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-100"><tr><th className="text-left p-2">Loan</th><th className="text-right p-2">EMI / month</th><th className="text-right p-2">Total interest</th></tr></thead>
                <tbody>
                  {k.lakhs.map((l) => {
                    const s = buildLoanScenario(kind, l);
                    return (
                      <tr key={l} className="border-t">
                        <td className="p-2"><Link href={`/loans/${loanSlug(kind, l)}/`} className="text-blue-700 hover:underline">{amountText(l)}</Link></td>
                        <td className="text-right p-2">{inr(s.ref.emi)}</td>
                        <td className="text-right p-2">{inr(s.ref.totalInterest)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <h2 className="text-2xl font-semibold mb-3">Guides</h2>
      <ul className="list-disc pl-6 mb-10 space-y-1">
        <li><Link href="/learn/loans/" className="text-blue-700 hover:underline">Loan basics: all lessons</Link></li>
        <li><Link href="/learn/loans/fixed-vs-floating-rates/" className="text-blue-700 hover:underline">Fixed vs floating interest rates</Link></li>
        <li><Link href="/learn/loans/compare-loan-offers/" className="text-blue-700 hover:underline">How to compare loan offers</Link></li>
        <li><Link href="/learn/loans/calculate-true-cost/" className="text-blue-700 hover:underline">The true cost of a loan</Link></li>
      </ul>

      <p className="mb-10">
        Paying for a home on a salary? See <Link href="/salary/" className="text-blue-700 underline">in-hand salary by CTC</Link> and{' '}
        <Link href="/income-tax/" className="text-blue-700 underline">income tax by salary</Link>.
      </p>

      <p className="text-xs text-slate-500 border-t pt-4">
        Standard reducing-balance EMI with monthly rests. Figures are computed and rounded to the rupee.
      </p>
    </main>
  );
}
