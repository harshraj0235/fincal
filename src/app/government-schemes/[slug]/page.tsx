import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GovernmentSchemePostClient from '../../government-scheme-post/GovernmentSchemePostClient';
import { governmentSchemes } from '@/data/governmentSchemesData';
import { schemeGuideUpdates } from '@/data/schemeGuideUpdates';

const BASE = 'https://moneycal.in';
const clean = (s: string) => (s || '').replace(/\s*2025\s*/g, ' ').replace(/\s+/g, ' ').trim();

function getScheme(slug: string) {
  const base: any = governmentSchemes.find((s: any) => s.slug === slug);
  if (!base) return null;
  const upd = schemeGuideUpdates[slug] || {};
  return { ...base, ...upd, coverImage: `https://moneycal.in/government-schemes/${slug}/opengraph-image` };
}

export async function generateStaticParams() {
  const seen = new Set<string>();
  return governmentSchemes
    .filter((s: any) => (seen.has(s.slug) ? false : (seen.add(s.slug), true)))
    .map((scheme: any) => ({ slug: scheme.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const scheme = getScheme(slug);
  if (!scheme) return { title: 'Scheme Not Found | MoneyCal' };
  // Title freshness must match the real lastUpdated date — claiming a
  // Dec 2026 update on a page untouched since 2025 is a fake-freshness signal.
  const updated = scheme.lastUpdated || '2026-12-25';
  const updatedLabel = new Date(updated).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  // Title/meta trims (template-level only): the root layout appends
  // " | MoneyCal.in" (14 chars), so keep the title ≤60 chars in total —
  // the eligibility/benefit/apply suffix is added only when it fits,
  // otherwise the scheme's own title stands alone instead of truncating
  // mid-phrase in search results. Description capped at 160 on a word
  // boundary; the Hindi-guide suffix is added only when it fits whole.
  const baseTitle = clean(scheme.titleHindi || scheme.title);
  const titleSuffix = ` — पात्रता, लाभ, आवेदन (${updatedLabel} अपडेट)`;
  const title = baseTitle.length + titleSuffix.length + 14 <= 60 ? baseTitle + titleSuffix : baseTitle;
  const excerpt = clean(scheme.excerptHindi || scheme.excerpt || '');
  const descSuffix = ' पात्रता, दस्तावेज़ और official link के साथ Hindi guide।';
  const fullDesc = excerpt + descSuffix;
  const description = fullDesc.length <= 160
    ? fullDesc
    : excerpt.length <= 160
      ? excerpt
      : excerpt.slice(0, 160).replace(/\s+\S*$/, '');
  const url = `${BASE}/government-schemes/${scheme.slug}/`;
  const image = `${url}opengraph-image`;
  return {
    title, description,
    keywords: [...(scheme.keywords || []), `${clean(scheme.titleHindi || scheme.title)} पात्रता`, 'sarkari yojana hindi', 'government scheme apply online'].slice(0, 15),
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'MoneyCal India', locale: 'hi_IN', type: 'article', publishedTime: updated, modifiedTime: updated, authors: [`${BASE}/author/harsh-raj/`], images: [{ url: image, width: 1200, height: 675, alt: clean(scheme.titleHindi || scheme.title) }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function GovernmentSchemePostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const scheme = getScheme(slug);
  if (!scheme) notFound();
  const related = governmentSchemes
    .filter((s: any) => s.slug !== scheme.slug && s.category === scheme.category)
    .slice(0, 3)
    .map((s: any) => ({ ...s, coverImage: `https://moneycal.in/government-schemes/${s.slug}/opengraph-image` }));
  const url = `${BASE}/government-schemes/${scheme.slug}/`;
  const faqs = scheme.faqSchema?.length ? scheme.faqSchema : [
    { question: `${clean(scheme.titleHindi || scheme.title)} का लाभ किसे मिलेगा?`, answer: (scheme.eligibility || []).slice(0, 3).join(' ') || 'पात्रता की पूरी जानकारी ऊपर guide में दी गई है, अंतिम पुष्टि official portal पर करें।' },
    { question: 'आवेदन कैसे करें?', answer: (scheme.applicationProcess || []).slice(0, 3).join(' ') || 'Official website से आवेदन करें, किसी agent को पैसे न दें।' },
    { question: 'कौन से दस्तावेज़ लगेंगे?', answer: (scheme.documents || []).slice(0, 5).join(', ') || 'Aadhaar और bank details आमतौर पर ज़रूरी होते हैं।' },
  ];
  const jsonLd = [
    // datePublished is the article's own date (lastUpdated), not the scheme's
    // launchDate — bulk launch dates made every post look published the same day.
    { '@context': 'https://schema.org', '@type': 'Article', headline: clean(scheme.titleHindi || scheme.title), description: clean(scheme.excerptHindi || scheme.excerpt || ''), image: [{ '@type': 'ImageObject', url: `${url}opengraph-image`, width: 1200, height: 675 }], thumbnailUrl: `${url}opengraph-image`, datePublished: scheme.lastUpdated || '2026-12-25', dateModified: scheme.lastUpdated || '2026-12-25', author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE}/author/harsh-raj/`, sameAs: ['https://www.linkedin.com/in/harshitpatel9','https://github.com/harshraj0235'] }, publisher: { '@type': 'Organization', name: 'MoneyCal India', url: BASE, logo: { '@type': 'ImageObject', url: `${BASE}/apple-icon` } }, mainEntityOfPage: url, articleSection: scheme.categoryHindi || scheme.category, inLanguage: 'hi-IN', isAccessibleForFree: true, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1'] } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f: any) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Sarkari Yojana', item: BASE + '/schemes/' },
      { '@type': 'ListItem', position: 3, name: clean(scheme.titleHindi || scheme.title), item: url },
    ] },
  ];
  return (
    <>
      {jsonLd.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <GovernmentSchemePostClient initialScheme={{ ...scheme, faqSchema: faqs }} related={related} />
    </>
  );
}
