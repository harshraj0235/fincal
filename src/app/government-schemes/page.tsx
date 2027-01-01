import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import ClientComponent from './GovernmentSchemesClient';
import { governmentSchemes, schemeCategories } from '@/data/governmentSchemesData';

// Title ≤60 chars with the layout's " | MoneyCal.in" suffix; description ≤160.
const TITLE = 'Gov Schemes India: Eligibility & Apply Guide';
const DESCRIPTION = 'Central and state government schemes in India by category, with eligibility, benefits, documents and application steps for each.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: 'https://moneycal.in/government-schemes/'
  }
};

export default function Page() {
  // Schemes store the category name; match on name or id, and keep any others under "Other schemes".
  const known = (s: any) => schemeCategories.find((c: any) => c.name === s.category || c.id === s.category);
  const groups = [
    ...schemeCategories.map((c: any) => ({ c, items: governmentSchemes.filter((s: any) => known(s) === c) })),
    { c: { id: 'other', name: 'Other schemes' }, items: governmentSchemes.filter((s: any) => !known(s)) },
  ].filter((g: any) => g.items.length > 0);
  const hubSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: TITLE,
        description: DESCRIPTION,
        url: 'https://moneycal.in/government-schemes/',
        inLanguage: 'hi-IN',
        isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: governmentSchemes.length,
          itemListElement: governmentSchemes.slice(0, 20).map((s: any, i: number) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: s.titleHindi || s.title,
            url: `https://moneycal.in/government-schemes/${s.slug}/`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
          { '@type': 'ListItem', position: 2, name: 'Government Schemes', item: 'https://moneycal.in/government-schemes/' },
        ],
      },
    ],
  };
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema) }} />
    <div className="max-w-6xl mx-auto px-4 pt-8">
      <h1 className="text-3xl font-black text-slate-950 mb-2 sm:text-4xl">Government schemes in India: eligibility, benefits and how to apply</h1>
      <p className="text-slate-600">{governmentSchemes.length} central and state schemes — kaun apply kar sakta hai, kitna fayda milega, documents aur apply process, sab Hindi me samjhaya gaya hai.</p>
    </div>
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div></div>}>
      <ClientComponent />
    </Suspense>
    {/* Plain index so every scheme page is linked in the HTML. */}
    <section className="max-w-6xl mx-auto px-4 pb-12">
      <h2 className="text-2xl font-black text-slate-950 mb-5">All schemes by category</h2>
      {groups.map(({ c, items }: any) => (
        <div key={c.id} className="mb-6">
          <h3 className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-black uppercase tracking-wide text-blue-800 mb-3">{c.name} · {items.length}</h3>
          {/* Lean link list (no per-item card markup) keeps hub HTML <200KB as schemes grow. */}
          <p className="text-sm leading-7">
            {items.map((s: any, i: number) => (
              <React.Fragment key={s.slug}>{i > 0 ? ' · ' : ''}<Link href={`/government-schemes/${s.slug}/`} className="font-semibold text-slate-700 hover:text-blue-700">{s.title}</Link></React.Fragment>
            ))}
          </p>
        </div>
      ))}
    </section>
    </>
  );
}
