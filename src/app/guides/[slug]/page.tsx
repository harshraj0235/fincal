import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { guides, getGuide } from '@/data/guides';

const BASE_URL = 'https://moneycal.in';

// Only guides that passed the quality gate and editor approval exist; anything else is a 404.
export const dynamicParams = false;

// A static export needs at least one page per route. Until the first guide is approved, a placeholder slug is
// exported; it renders the 404 page (getGuide returns nothing) and is not in the sitemap.
const NO_GUIDES_SLUG = '_none';
export async function generateStaticParams() {
  return guides.length ? guides.map((g) => ({ slug: g.slug })) : [{ slug: NO_GUIDES_SLUG }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: 'Guide not found' };
  const url = `${BASE_URL}/guides/${guide.slug}/`;
  const image = `${url}opengraph-image`;
  const imageAlt = guide.image_alt || guide.title;
  return {
    title: guide.title,
    description: guide.meta_description,
    keywords: guide.primary_keyword ? [guide.primary_keyword] : undefined,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.meta_description,
      url,
      type: 'article',
      siteName: 'MoneyCal.in',
      locale: guide.language === 'hi-IN' ? 'hi_IN' : 'en_IN',
      publishedTime: guide.published_at,
      authors: guide.reviewed_by ? [guide.reviewed_by] : undefined,
      // The per-guide opengraph-image.tsx generates a 1200x675 PNG for sharing/Discover;
      // Next merges it in. The topic SVG stays the visible thumbnail.
      images: [{ url: image, width: 1200, height: 675, alt: imageAlt }],
      modifiedTime: guide.updated_at,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.meta_description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}/`;
  const image = `${url}opengraph-image`;
  const imageAlt = guide.image_alt || guide.title;
  const faqs = guide.faqs && guide.faqs.length ? guide.faqs.map((f: any) => ({ q: f.q || f.question, a: f.a || f.answer })) : [{ q: guide.title, a: guide.summary_answer }];
  const related = guide.related && guide.related.length ? guide.related : [
    { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
    { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
    { label: 'Income tax calculator', href: '/calculators/income-tax-calculator/' },
  ];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': guide.kind === 'news-explainer' ? 'NewsArticle' : 'Article',
        image: [image],
        inLanguage: guide.language || 'en-IN',
        headline: guide.title,
        description: guide.meta_description,
        datePublished: guide.published_at,
        dateModified: guide.updated_at,
        mainEntityOfPage: url,
        publisher: { '@type': 'Organization', name: 'MoneyCal.in', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/apple-icon` } },
        ...(guide.reviewed_by ? { author: { '@type': 'Person', name: guide.reviewed_by, url: `${BASE_URL}/about-us/` } } : {}),
        citation: guide.sources.map((s) => s.url),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${BASE_URL}/guides/` },
          { '@type': 'ListItem', position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-slate-800" lang={guide.language || 'en-IN'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/guides/" className="hover:underline">Guides</Link>
      </nav>
      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{guide.title}</h1>
      <p className="mt-3 text-sm text-slate-500">
        Facts as of {formatDate(guide.as_of)} · Updated {formatDate(guide.updated_at)}
        {guide.reviewed_by ? <> · Reviewed by <Link href="/about-us/" className="underline">{guide.reviewed_by}</Link></> : null}
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={guide.image || '/images/blog-default.jpg'} alt={imageAlt} width={1200} height={675} fetchPriority="high" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
      <p className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-4 text-base">{guide.summary_answer}</p>
      <div className="guide-body mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{guide.body_markdown}</ReactMarkdown>
      </div>
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">Related calculators — apne numbers khud check karo</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.href}><Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link></li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link className="text-blue-700 underline" href="/calculators/">All calculators</Link> · <Link className="text-blue-700 underline" href="/guides/">Sab guides</Link> · <Link className="text-blue-700 underline" href="/about-us/">About MoneyCal</Link></p>
      </section>
      <section className="mt-12 border-t pt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-800">Sources checked</h2>
        <ul className="list-disc space-y-1 pl-6">
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="noopener" className="text-blue-700 underline">{s.title || s.url}</a> — {s.publisher}
              {s.published_at ? `, ${formatDate(s.published_at)}` : ''} (retrieved {formatDate(s.retrieved_at)})
            </li>
          ))}
        </ul>
        <p className="mt-4">
          This guide is general information, not investment, tax or legal advice. Rules and rates change; check the official
          source before acting. Read our <Link href="/editorial-policy/" className="text-blue-700 underline">editorial policy</Link>.
        </p>
      </section>
    </article>
  );
}
