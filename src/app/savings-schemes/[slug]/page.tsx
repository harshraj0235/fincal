import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QUARTER, SOURCE } from '@/data/rates/smallSavings';
import {
  afterTax, allSavingsPages, AMOUNTS, buildMis, buildNsc, buildPpf, buildScss, buildSsy, lakhText, parseSavingsSlug,
  rupees as inr, type SavingsKind, slugFor, SLABS,
} from '@/lib/finance/savingsScenarios';

// Only the listed schemes and amounts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return allSavingsPages().map((p) => ({ slug: p.slug }));
}

const SITE = 'https://moneycal.in';

type Faq = { q: string; a: string };
type View = {
  crumb: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  calculator: { href: string; name: string };
  body: React.ReactNode;
  faqs: Faq[];
};

const Table = ({ head, rows }: { head: string[]; rows: (string | number)[][] }) => (
  <div className="overflow-x-auto mb-8">
    <table className="w-full overflow-hidden rounded-2xl text-sm shadow-sm ring-1 ring-slate-200">
      <thead className="bg-blue-700 text-white"><tr>{head.map((h, i) => <th key={h} className={`p-2 ${i ? 'text-right' : 'text-left'}`}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className="border-t">{r.map((c, j) => <td key={j} className={`p-2 ${j ? 'text-right' : ''}`}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

const TaxTable = ({ interest, label }: { interest: number; label: string }) => (
  <Table head={['Your tax slab', `${label} after tax`]} rows={SLABS.map((s) => [`${s}%`, inr(afterTax(interest, s))])} />
);

function view(kind: SavingsKind, lakh: number): View {
  const amt = lakhText(lakh);
  if (kind === 'ppf') {
    const s = buildPpf(lakh);
    return {
      crumb: `PPF ${amt} a year`,
      title: `PPF on ${amt} a Year: Maturity Value After 15, 20 and 25 Years`,
      description: `${amt} a year in PPF at ${s.rate}% grows to ${inr(s.maturity)} in 15 years, tax-free. Year-by-year table, extension to 20 and 25 years, and the effect of rate changes.`,
      h1: `PPF on ${amt} a year`,
      answer: `Paying ${amt} into PPF by 5 April every year at the current ${s.rate}% gives ${inr(s.maturity)} after 15 years: ${inr(s.invested)} paid in and ${inr(s.maturity - s.invested)} interest, all tax-free. Paying the same amount in 12 monthly instalments gives ${inr(s.monthlyMaturity)}.`,
      calculator: { href: '/calculators/ppf-calculator/', name: 'PPF calculator' },
      body: (
        <>
          <h2 className="text-2xl font-black text-slate-950 mb-4">Year by year at {s.rate}%</h2>
          <Table head={['Year', 'Paid in', 'Interest', 'Balance']} rows={s.rows.map((r) => [r.year, inr(r.deposit), inr(r.interest), inr(r.balance)])} />
          <h2 className="text-2xl font-black text-slate-950 mb-4">If you extend the account</h2>
          <p className="mb-3">After 15 years you can extend PPF in blocks of 5 years, with or without new deposits. With {amt} a year continuing:</p>
          <Table head={['Years', 'Paid in', 'Value']} rows={[[15, inr(s.invested), inr(s.maturity)], ...s.extensions.map((e) => [e.years, inr(e.invested), inr(e.value)])]} />
          <h2 className="text-2xl font-black text-slate-950 mb-4">If the rate changes</h2>
          <p className="mb-3">The PPF rate is reset every quarter and applies to the whole balance. Value after 15 years at:</p>
          <Table head={['Rate', 'Value after 15 years']} rows={s.byRate.map((b) => [`${b.rate}%`, inr(b.value)])} />
        </>
      ),
      faqs: [
        { q: `How much will ${amt} a year in PPF give after 15 years?`, a: `${inr(s.maturity)} at ${s.rate}% if each year's amount is paid by 5 April, or ${inr(s.monthlyMaturity)} if it is paid monthly. Interest is worked out on the lowest balance between the 5th and the end of each month and credited on 31 March.` },
        { q: 'Is PPF maturity taxable?', a: 'No. Interest and maturity are tax-free. Deposits up to ₹1.5 lakh a year are deductible under section 80C, but only under the old tax regime.' },
        { q: 'What are the PPF deposit limits?', a: 'At least ₹500 and at most ₹1.5 lakh in a financial year.' },
      ],
    };
  }
  if (kind === 'ssy') {
    const s = buildSsy(lakh);
    return {
      crumb: `Sukanya Samriddhi ${amt} a year`,
      title: `Sukanya Samriddhi on ${amt} a Year: Maturity Value at ${s.rate}%`,
      description: `${amt} a year in Sukanya Samriddhi Yojana at ${s.rate}% grows to ${inr(s.maturity)} at maturity after 21 years, tax-free. Year-by-year table and rate sensitivity.`,
      h1: `Sukanya Samriddhi Yojana on ${amt} a year`,
      answer: `Paying ${amt} a year by 5 April for 15 years at the current ${s.rate}% gives ${inr(s.maturity)} when the account matures 21 years after opening: ${inr(s.invested)} paid in and ${inr(s.maturity - s.invested)} tax-free interest.`,
      calculator: { href: '/calculators/sukanya-samriddhi-calculator/', name: 'Sukanya Samriddhi calculator' },
      body: (
        <>
          <h2 className="text-2xl font-black text-slate-950 mb-4">Year by year at {s.rate}%</h2>
          <p className="mb-3">Deposits stop after year 15. The balance keeps earning interest until year 21.</p>
          <Table head={['Year', 'Paid in', 'Interest', 'Balance']} rows={s.rows.map((r) => [r.year, inr(r.deposit), inr(r.interest), inr(r.balance)])} />
          <h2 className="text-2xl font-black text-slate-950 mb-4">If the rate changes</h2>
          <p className="mb-3">The rate is reset every quarter and applies to the whole balance. Maturity value at:</p>
          <Table head={['Rate', 'Value at 21 years']} rows={s.byRate.map((b) => [`${b.rate}%`, inr(b.value)])} />
        </>
      ),
      faqs: [
        { q: `What is the maturity value of ${amt} a year in Sukanya Samriddhi?`, a: `${inr(s.maturity)} at ${s.rate}%, assuming the rate stays the same and each deposit is made by 5 April. You pay in for 15 years; the account matures 21 years after it was opened.` },
        { q: 'Who can open a Sukanya Samriddhi account?', a: 'A parent or legal guardian, for a girl child below 10 years. The deposit is at least ₹250 and at most ₹1.5 lakh in a financial year.' },
        { q: 'Is Sukanya Samriddhi tax-free?', a: 'Interest and maturity are tax-free. Deposits are deductible under section 80C, but only under the old tax regime.' },
      ],
    };
  }
  if (kind === 'scss') {
    const s = buildScss(lakh);
    return {
      crumb: `SCSS ${amt}`,
      title: `SCSS Interest on ${amt}: Quarterly Payout at ${s.rate}%`,
      description: `${amt} in the Senior Citizens Savings Scheme at ${s.rate}% pays ${inr(s.quarterly)} every quarter, ${inr(s.annual)} a year. Payout after tax at each slab.`,
      h1: `SCSS interest on ${amt}`,
      answer: `${amt} in SCSS at ${s.rate}% pays ${inr(s.quarterly)} every quarter (${inr(s.annual)} a year, ${inr(s.total)} over 5 years). The ${amt} is returned at maturity. The rate is fixed for the full 5 years when you open the account.`,
      calculator: { href: '/calculators/scss-calculator/', name: 'SCSS calculator' },
      body: (
        <>
          <h2 className="text-2xl font-black text-slate-950 mb-4">Payout</h2>
          <Table head={['Period', 'Interest']} rows={[['Every quarter', inr(s.quarterly)], ['Every year', inr(s.annual)], ['Over 5 years', inr(s.total)]]} />
          <h2 className="text-2xl font-black text-slate-950 mb-4">Yearly interest after tax</h2>
          <p className="mb-3">SCSS interest is taxed at your slab rate (plus 4% cess). Banks and post offices deduct TDS when a senior citizen&apos;s interest from them goes above ₹1 lakh in a financial year, unless you submit Form 15H.</p>
          <TaxTable interest={s.annual} label="Yearly interest" />
          <h2 className="text-2xl font-black text-slate-950 mb-4">Other amounts</h2>
          <Table head={['Deposit', 'Every quarter']} rows={AMOUNTS.scss.map((l) => [lakhText(l), inr(buildScss(l).quarterly)])} />
        </>
      ),
      faqs: [
        { q: `How much interest does ${amt} in SCSS pay?`, a: `${inr(s.quarterly)} a quarter, or ${inr(s.annual)} a year, at ${s.rate}%.` },
        { q: 'Who can invest in SCSS, and how much?', a: 'Residents aged 60 or more; retired employees aged 55 to 60 under certain conditions. The limit is ₹30 lakh per person across all SCSS accounts.' },
        { q: 'Is SCSS interest taxable?', a: 'Yes, at your slab rate. The deposit is deductible under section 80C under the old tax regime.' },
      ],
    };
  }
  if (kind === 'mis') {
    const s = buildMis(lakh);
    return {
      crumb: `Post Office MIS ${amt}`,
      title: `Post Office MIS on ${amt}: Monthly Income at ${s.rate}%`,
      description: `${amt} in the Post Office Monthly Income Scheme at ${s.rate}% pays ${inr(s.monthly)} a month for 5 years. Income after tax at each slab.`,
      h1: `Post Office Monthly Income Scheme on ${amt}`,
      answer: `${amt} in POMIS at ${s.rate}% pays ${inr(s.monthly)} every month for 5 years (${inr(s.annual)} a year), and the ${amt} is returned at maturity. The rate is fixed when you open the account.`,
      calculator: { href: '/calculators/post-office-mis-calculator/', name: 'Post Office MIS calculator' },
      body: (
        <>
          <h2 className="text-2xl font-black text-slate-950 mb-4">Payout</h2>
          <Table head={['Period', 'Interest']} rows={[['Every month', inr(s.monthly)], ['Every year', inr(s.annual)], ['Over 5 years', inr(s.total)]]} />
          <h2 className="text-2xl font-black text-slate-950 mb-4">Yearly income after tax</h2>
          <p className="mb-3">MIS interest is taxed at your slab rate (plus 4% cess). It does not qualify for section 80C.</p>
          <TaxTable interest={s.annual} label="Yearly interest" />
        </>
      ),
      faqs: [
        { q: `What is the monthly income on ${amt} in Post Office MIS?`, a: `${inr(s.monthly)} a month at ${s.rate}%.` },
        { q: 'What is the maximum deposit in Post Office MIS?', a: '₹9 lakh in a single account and ₹15 lakh in a joint account.' },
      ],
    };
  }
  const s = buildNsc(lakh);
  return {
    crumb: `NSC ${amt}`,
    title: `NSC on ${amt}: Maturity Value After 5 Years at ${s.rate}%`,
    description: `${amt} in National Savings Certificates at ${s.rate}% grows to ${inr(s.maturity)} in 5 years. Year-wise interest for section 80C and tax.`,
    h1: `NSC on ${amt}`,
    answer: `${amt} in NSC at ${s.rate}% grows to ${inr(s.maturity)} after 5 years, of which ${inr(s.interest)} is interest. Interest is compounded every year and paid at maturity. The rate is fixed when you buy the certificate.`,
    calculator: { href: '/calculators/nsc-calculator/', name: 'NSC calculator' },
    body: (
      <>
        <h2 className="text-2xl font-black text-slate-950 mb-4">Year-wise interest</h2>
        <p className="mb-3">Each year&apos;s interest is treated as reinvested. Under the old tax regime it counts towards section 80C for the first 4 years, and all of it is taxable income at your slab.</p>
        <Table head={['Year', 'Interest', 'Value']} rows={s.rows.map((r) => [r.year, inr(r.interest), inr(r.balance)])} />
        <h2 className="text-2xl font-black text-slate-950 mb-4">Total interest after tax</h2>
        <TaxTable interest={s.interest} label="5-year interest" />
      </>
    ),
    faqs: [
      { q: `What is the maturity value of ${amt} in NSC?`, a: `${inr(s.maturity)} after 5 years at ${s.rate}%.` },
      { q: 'Is NSC interest taxable?', a: 'Yes, at your slab rate. The deposit, and the reinvested interest of the first 4 years, qualify for section 80C under the old tax regime.' },
    ],
  };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = parseSavingsSlug(slug);
  if (!p) return {};
  const v = view(p.kind, p.lakh);
  const url = `${SITE}/savings-schemes/${slug}/`;
  return { title: v.title, description: v.description, alternates: { canonical: url }, openGraph: { title: v.title, description: v.description, url, type: 'article', locale: 'hi_IN', images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: v.title }] }, twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = parseSavingsSlug(slug);
  if (!p) notFound();
  const v = view(p.kind, p.lakh);
  const url = `${SITE}/savings-schemes/${slug}/`;
  const siblings = AMOUNTS[p.kind].filter((l) => l !== p.lakh);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Savings schemes', item: `${SITE}/savings-schemes/` },
        { '@type': 'ListItem', position: 3, name: v.crumb, item: url },
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: v.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › <Link href="/savings-schemes/" className="hover:underline">Savings schemes</Link> › <span>{v.crumb}</span>
      </nav>
      <h1 className="text-3xl font-black text-slate-950 mb-4 sm:text-4xl">{v.h1}</h1>
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 mb-8">
        <p className="text-lg">{v.answer}</p>
        <p className="text-sm text-slate-600 mt-2">Rates for {QUARTER}.</p>
      </div>
      {v.body}
      <p className="mb-8">
        Try your own amount in the <Link href={v.calculator.href} className="text-blue-700 underline">{v.calculator.name}</Link>.
      </p>
      {siblings.length > 0 && (
        <>
          <h2 className="text-xl font-semibold mb-2">Other amounts</h2>
          <ul className="flex flex-wrap gap-2 mb-8">
            {siblings.map((l) => (
              <li key={l}><Link href={`/savings-schemes/${slugFor(p.kind, l)}/`} className="inline-block border border-slate-300 rounded-full px-3 py-1 text-sm hover:bg-slate-100">{lakhText(l)}</Link></li>
            ))}
          </ul>
        </>
      )}
      <h2 className="text-2xl font-black text-slate-950 mb-4">Questions</h2>
      <dl className="mb-8 space-y-4">
        {v.faqs.map((f) => (<div key={f.q}><dt className="font-semibold">{f.q}</dt><dd>{f.a}</dd></div>))}
      </dl>
      <p className="mb-6"><Link href="/savings-schemes/" className="text-blue-700 underline">All small savings schemes and current rates</Link></p>
      <p className="text-xs text-slate-500 border-t pt-4">
        Rates: <a href={SOURCE.url} rel="noopener" className="underline">{SOURCE.name}</a>, {QUARTER}. Figures are computed with the same formulas as the MoneyCal calculators, assume the rate stays the same, and are not investment advice.
      </p>
    </main>
  );
}
