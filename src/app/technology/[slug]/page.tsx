import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { technologyPosts, getTechnologyPost } from '@/data/technology-posts';
import { ResponsiveAd } from '@/components/BannerAd';

const BASE_URL = 'https://moneycal.in';
export const dynamicParams = false;

export async function generateStaticParams() {
  return technologyPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getTechnologyPost(slug);
  if (!post) return { title: 'Technology Post Not Found | MoneyCal' };
  const url = `${BASE_URL}/technology/${post.slug}/`;
  const image = `${url}opengraph-image`;
  return {
    title: post.title,
    description: post.meta_description,
    keywords: [post.primary_keyword],
    alternates: { canonical: url },
    openGraph: {
      title: post.title, description: post.meta_description, url, type: 'article',
      siteName: 'MoneyCal.in', locale: 'hi_IN',
      publishedTime: post.published_at, modifiedTime: post.updated_at,
      authors: ['https://moneycal.in/author/harsh-raj/'],
      images: [{ url: image, width: 1200, height: 675, alt: post.image_alt }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.meta_description, images: [{ url: image, alt: post.image_alt }] },
  };
}

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }) + ' IST';

export default async function TechnologySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getTechnologyPost(slug);
  if (!post) notFound();
  const url = `${BASE_URL}/technology/${post.slug}/`;
  const image = `${url}opengraph-image`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle', image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 675 }], thumbnailUrl: image, inLanguage: 'hi-IN', headline: post.title,
        description: post.meta_description, datePublished: post.published_at,
        dateModified: post.updated_at, mainEntityOfPage: url,
        articleSection: 'Technology', isAccessibleForFree: true,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1'] },
        author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE_URL}/author/harsh-raj/`, image: `${BASE_URL}/images/author-harsh-raj.jpg`, jobTitle: 'Founder & Editor, MoneyCal', sameAs: ['https://www.linkedin.com/in/harshitpatel9', 'https://github.com/harshraj0235'] },
        publisher: { '@type': 'Organization', name: 'MoneyCal.in', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/apple-icon` } },
        citation: post.sources.map((s) => s.url),
      },
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Technology', item: `${BASE_URL}/technology/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return (
    <article className="mx-auto max-w-3xl px-4 pt-3 pb-10 text-slate-800" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{post.title}</h1>
      <div className="mt-4 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/author-harsh-raj-v3.svg" alt="Harsh Raj, MoneyCal ke sansthapak aur sampadak" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <p className="text-sm text-slate-500">
          लेखक <Link href="/author/harsh-raj/" rel="author" className="font-semibold text-slate-700 underline">Harsh Raj</Link> (Founder &amp; Editor)
          <span className="block">प्रकाशित {formatDateTime(post.published_at)} · Updated {formatDateTime(post.updated_at)}</span>
        </p>
      </div>
      <section aria-label="मुख्य बातें" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">मुख्य बातें</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
          {post.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={post.image_alt} width={1200} height={675} fetchPriority="high" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
      <p className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-4 text-base">{post.summary_answer}</p>
      <div className="mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body_markdown}</ReactMarkdown>
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">आम सवाल</h2>
        <div className="mt-4 space-y-3">
          {post.faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border bg-white p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-slate-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">आगे पढ़ो</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {post.related.map((r) => (
            <li key={r.href}><Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link></li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link className="text-blue-700 underline" href="/technology/">सभी Technology पोस्ट</Link> · <Link className="text-blue-700 underline" href="/guides/">Daily finance khabar</Link> · <Link className="text-blue-700 underline" href="/calculators/">सभी calculators</Link></p>
        <p className="mt-3 text-sm text-slate-600">MoneyCal ko Google par apna pasandeeda source banayein, taaki roz ki khabar sabse pehle aapko mile.</p>
      </section>
      <ResponsiveAd slot="7354124908" className="mt-10" />
      <section className="mt-12 border-t pt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-800">Sources checked</h2>
        <ul className="list-disc space-y-1 pl-6">
          {post.sources.map((s) => (
            <li key={s.url}><a href={s.url} rel="noopener" className="text-blue-700 underline">{s.title || s.url}</a> — {s.publisher}</li>
          ))}
        </ul>
        <p className="mt-4">Disclaimer: यह सामान्य जानकारी है। Daam aur features company kabhi bhi badal sakti hai, kharidne se pehle official website par check karein.</p>
      </section>
    </article>
  );
}
