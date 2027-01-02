import React from 'react';
import { Metadata } from 'next';
import { getCalculatorById, calculatorCategories } from '@/data/calculatorData';
import ClientCalculatorDispatcher from './ClientCalculatorDispatcher';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { amountText, LOAN_KINDS, loanSlug, type LoanKind } from '@/lib/finance/loanScenarios';
import withOwnH1 from '@/data/calculatorsWithOwnH1.json';

// Calculators that belong to a topic cluster link to its hub (and, for loans, to that loan type's EMI pages).
const CLUSTER: Record<string, { href: string; label: string; loan?: LoanKind }> = {
  'emi-calculator': { href: '/loans/', label: 'EMI tables for home, personal and car loans' },
  'home-loan-calculator': { href: '/loans/', label: 'Home loan EMI tables', loan: 'home' },
  'personal-loan-calculator': { href: '/loans/', label: 'Personal loan EMI tables', loan: 'personal' },
  'car-loan-calculator': { href: '/loans/', label: 'Car loan EMI tables', loan: 'car' },
  'prepayment-calculator': { href: '/loans/', label: 'Loan EMI tables and prepayment examples', loan: 'home' },
  'loan-affordability-calculator': { href: '/loans/', label: 'Loan EMI tables' },
  'income-tax-regime-comparison-calculator': { href: '/income-tax/', label: 'Income tax by salary, both regimes' },
  'hra-exemption-calculator': { href: '/income-tax/', label: 'Income tax slabs and calculators' },
  'section-80c-calculator': { href: '/income-tax/', label: 'Income tax slabs and calculators' },
  'advance-tax-calculator': { href: '/income-tax/', label: 'Income tax slabs and calculators' },
  'tds-calculator': { href: '/income-tax/', label: 'Income tax slabs and calculators' },
  'ctc-calculator': { href: '/salary/', label: 'In-hand salary by CTC' },
  'salary-calculator': { href: '/salary/', label: 'In-hand salary by CTC' },
  'gratuity-calculator': { href: '/salary/', label: 'Salary calculators and in-hand pay by CTC' },
  'epf-calculator': { href: '/retirement/', label: 'Retirement corpus tables and calculators' },
  'sip-calculator': { href: '/mutual-funds/', label: 'SIP growth tables from ₹500 to ₹50,000 a month' },
  'step-up-sip-calculator': { href: '/mutual-funds/', label: 'SIP and step-up SIP growth tables' },
  'swp-calculator': { href: '/mutual-funds/', label: 'SIP and lump sum growth tables' },
  'inflation-adjusted-sip-calculator': { href: '/mutual-funds/', label: 'SIP growth tables with inflation-adjusted values' },
  'mutual-fund-returns-calculator': { href: '/mutual-funds/', label: 'SIP and lump sum growth tables' },
  'retirement-calculator': { href: '/retirement/', label: 'Retirement corpus needed by monthly expense and age' },
  'nps-calculator': { href: '/retirement/', label: 'Retirement corpus tables and calculators' },
  'pension-calculator': { href: '/retirement/', label: 'Retirement corpus tables and calculators' },
  'apy-calculator': { href: '/retirement/', label: 'Retirement corpus tables and calculators' },
  'kvp-calculator': { href: '/savings-schemes/', label: 'All small savings schemes and current rates' },
  'salary-hike-calculator': { href: '/salary/', label: 'In-hand salary by CTC' },
  'cagr-calculator': { href: '/mutual-funds/', label: 'SIP and lump sum growth tables' },
  'ppf-calculator': { href: '/savings-schemes/', label: 'PPF maturity tables and current small savings rates' },
  'sukanya-samriddhi-calculator': { href: '/savings-schemes/', label: 'Sukanya Samriddhi maturity tables and current rates' },
  'scss-calculator': { href: '/savings-schemes/', label: 'SCSS quarterly interest by amount and current rates' },
  'post-office-mis-calculator': { href: '/savings-schemes/', label: 'Post Office MIS monthly income and current rates' },
  'nsc-calculator': { href: '/savings-schemes/', label: 'NSC maturity tables and current rates' },
  'rd-calculator': { href: '/savings-schemes/', label: 'Current post office and small savings rates' },
  'fd-calculator': { href: '/savings-schemes/', label: 'Post office time deposit and small savings rates' },
};

export async function generateStaticParams() {
  const ids: { id: string }[] = [];
  calculatorCategories.forEach(cat => cat.calculators.forEach(calc => ids.push({ id: calc.id })));
  return ids;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const calculator = getCalculatorById(resolvedParams.id);
  
  if (!calculator) {
    return { title: 'Not Found' };
  }

  const title = (calculator.seoTitle || calculator.hinglishTitle || `${calculator.name} India - Free Online Calculator`).replace(/\s*\|\s*MoneyCal(\.in)?\s*$/i, '');
  const description = calculator.description;
  const keywords = calculator.keywords?.join(', ');
  // Topic thumbnail (1200x675) when the tool ships one in public/images/calculators/.
  const images = [{ url: `https://moneycal.in/calculators/${resolvedParams.id}/opengraph-image`, width: 1200, height: 675, alt: calculator.hinglishTitle || calculator.name }];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://moneycal.in/calculators/${resolvedParams.id}/`
    },
    openGraph: {
      title,
      description,
      url: `https://moneycal.in/calculators/${resolvedParams.id}/`,
      siteName: 'MoneyCal India',
      locale: 'hi_IN',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    }
  };
}

export default async function CalculatorPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const calculator = getCalculatorById(resolvedParams.id);
  
  if (!calculator) {
    notFound();
  }

  // 1. SoftwareApplication Schema (For "Tool" E-E-A-T)
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": calculator.name,
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "All",
    "description": calculator.description,
    "url": `https://moneycal.in/calculators/${resolvedParams.id}/`,
    "image": `https://moneycal.in/calculators/${resolvedParams.id}/opengraph-image`,
    "inLanguage": "hi-IN",
    "author": { "@type": "Person", "name": "Harsh Raj", "url": "https://moneycal.in/author/harsh-raj/" },
    "publisher": { "@type": "Organization", "name": "MoneyCal.in", "url": "https://moneycal.in" },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR"
    }
  };

  // 2. FAQPage Schema (For Rich Snippets)
  let faqSchema = null;
  if (calculator.faqs && calculator.faqs.length > 0) {
    faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": calculator.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
  }

  // 3. HowTo Schema (If steps exist)
  let howToSchema = null;
  if (calculator.howToSteps && calculator.howToSteps.length > 0) {
    howToSchema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": `How to use the ${calculator.name}`,
      "description": calculator.introduction || calculator.description,
      "step": calculator.howToSteps.map((step, index) => ({
        "@type": "HowToStep",
        "url": `https://moneycal.in/calculators/${resolvedParams.id}#step${index + 1}`,
        "name": step.step,
        "text": step.description
      }))
    };
  }

  // 4. Breadcrumb + related tools: server-rendered links so every calculator connects to its neighbours.
  const pageUrl = `https://moneycal.in/calculators/${resolvedParams.id}/`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://moneycal.in/" },
      { "@type": "ListItem", "position": 2, "name": "Calculators", "item": "https://moneycal.in/calculators/" },
      { "@type": "ListItem", "position": 3, "name": calculator.name, "item": pageUrl }
    ]
  };
  const category = calculatorCategories.find((c) => c.calculators.some((x) => x.id === calculator.id));
  const relatedIds = (calculator.relatedCalculators && calculator.relatedCalculators.length > 0)
    ? calculator.relatedCalculators
    : (category?.calculators ?? []).map((x) => x.id);
  const related = relatedIds
    .filter((id) => id !== calculator.id)
    .map((id) => getCalculatorById(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .slice(0, 6);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/" className="hover:text-blue-700">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link href="/calculators/" className="hover:text-blue-700">Calculators</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-gray-700">{calculator.name}</li>
        </ol>
      </nav>
      {/* Inject JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {howToSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3">
        <ul className="flex flex-wrap gap-2 text-xs font-medium text-blue-900">
          {['✓ Bilkul free', '✓ Login nahi chahiye', '✓ Turant result', '✓ Latest rates/rules update'].map((t) => (
            <li key={t} className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200">{t}</li>
          ))}
        </ul>
        <nav aria-label="Is page par" className="flex flex-wrap gap-2 mt-3 text-sm">
          <a href="#calculator" className="px-3 py-1.5 rounded-full bg-blue-700 text-white font-semibold">Calculator use karein ↓</a>
          <a href="#related-calculators" className="px-3 py-1.5 rounded-full border border-blue-300 text-blue-800 font-medium">Related calculators</a>
          <Link href="/guides/" className="px-3 py-1.5 rounded-full border border-blue-300 text-blue-800 font-medium">Finance khabar padhein</Link>
          <Link href="/jobs/" className="px-3 py-1.5 rounded-full border border-blue-300 text-blue-800 font-medium">Sarkari naukri dekhein</Link>
        </nav>
      </div>
      {!(withOwnH1 as string[]).includes(calculator.id) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="mb-8 text-center max-w-4xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-600">
                {calculator.hinglishTitle || calculator.name.replace(/\s+/g, ' ').trim()}
              </span>
            </h1>
            {calculator.introduction && (
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">{calculator.introduction}</p>
            )}
          </div>
        </div>
      )}
      {/* Client Component mounting the actual React tool */}
      <div id="calculator" className="scroll-mt-24">
        <ClientCalculatorDispatcher calculatorId={resolvedParams.id} />
      </div>
      {calculator.seoUpgraded2027 && calculator.introduction && (
        <section aria-labelledby="hindi-guide" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <h2 id="hindi-guide" className="text-2xl font-bold text-gray-900 mb-2">{calculator.hinglishTitle || calculator.name}</h2>
          <p className="text-sm text-gray-500 mb-4">लेखक: <Link href="/author/harsh-raj/" className="text-blue-700 underline">Harsh Raj</Link>{calculator.lastUpdated ? ` · अपडेट: ${calculator.lastUpdated}` : ''}</p>
          {calculator.introduction.split(/\n\n+/).map((para, i) => (
            <p key={i} className="text-base leading-relaxed text-gray-800 mb-4">{para}</p>
          ))}
          {calculator.exampleTable && calculator.exampleTable.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-gray-200 mb-6">
              <table className="w-full text-left text-base">
                <caption className="text-left font-semibold text-gray-900 p-3">उदाहरण का हिसाब</caption>
                <tbody>
                  {calculator.exampleTable.map((row, i) => (
                    <tr key={row.label} className={i === calculator.exampleTable!.length - 1 ? 'bg-blue-50 font-bold text-blue-900' : 'border-t border-gray-100'}>
                      <th scope="row" className="p-3 font-medium text-gray-700">{row.label}</th>
                      <td className="p-3 text-right whitespace-nowrap">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {calculator.methodology && <p className="text-sm leading-relaxed text-gray-600 mb-4">गणना विधि: {calculator.methodology}</p>}
          {calculator.sourceUrl && (
            <p className="text-sm mb-6">आधिकारिक स्रोत: <a href={calculator.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{calculator.sourceName || calculator.sourceUrl}</a></p>
          )}
          {calculator.faqs && calculator.faqs.length > 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">आम सवाल</h3>
              {calculator.faqs.map((faq) => (
                <details key={faq.question} className="border-b border-gray-200 py-3">
                  <summary className="font-semibold text-gray-900 cursor-pointer">{faq.question}</summary>
                  <p className="text-base leading-relaxed text-gray-700 mt-2">{faq.answer}</p>
                </details>
              ))}
            </div>
          )}
        </section>
      )}
      {CLUSTER[calculator.id] && (
        <section aria-labelledby="worked-examples" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <h2 id="worked-examples" className="text-xl font-bold text-gray-900 mb-2">Worked examples</h2>
          <p className="mb-3"><Link href={CLUSTER[calculator.id].href} className="text-blue-700 underline">{CLUSTER[calculator.id].label}</Link></p>
          {CLUSTER[calculator.id].loan && (
            <ul className="flex flex-wrap gap-2">
              {LOAN_KINDS[CLUSTER[calculator.id].loan!].lakhs.map((l) => (
                <li key={l}><Link href={`/loans/${loanSlug(CLUSTER[calculator.id].loan!, l)}/`} className="block px-3 py-1 rounded-full border border-gray-300 text-sm hover:bg-gray-100">EMI on {amountText(l)}</Link></li>
              ))}
            </ul>
          )}
        </section>
      )}
      {related.length > 0 && (
        <section aria-labelledby="related-calculators" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <h2 id="related-calculators" className="text-xl font-bold text-gray-900 mb-4">
            Related calculators{category ? ` in ${category.name}` : ''}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <li key={r.id}>
                <Link href={`/calculators/${r.id}/`} className="block p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300">
                  <span className="font-semibold text-gray-900">{r.name}</span>
                  <span className="block text-sm text-gray-600 mt-1 line-clamp-2">{r.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
