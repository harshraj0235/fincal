import React from 'react';
import { Metadata } from 'next';
import { getCalculatorById, calculatorCategories } from '@/data/calculatorData';
import ClientCalculatorDispatcher from './ClientCalculatorDispatcher';
import { notFound } from 'next/navigation';
import Link from 'next/link';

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

  const title = calculator.hinglishTitle || `${calculator.name} India - Free Online Calculator`;
  const description = calculator.description;
  const keywords = calculator.keywords?.join(', ');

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
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
      
      {/* Client Component mounting the actual React tool */}
      <ClientCalculatorDispatcher calculatorId={resolvedParams.id} />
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
