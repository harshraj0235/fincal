import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { learnArticles, getLearnArticle } from '@/data/learnArticles';

const BASE_URL = 'https://moneycal.in';
export const dynamicParams = false;

export async function generateStaticParams() {
  return learnArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) return { title: 'Article not found' };
  const url = `${BASE_URL}/learn/${article.slug}/`;
  const image = `${url}opengraph-image`;
  return {
    title: article.title,
    description: article.meta_description,
    keywords: [article.primary_keyword],
    alternates: { canonical: url },
    openGraph: {
      title: article.title, description: article.meta_description, url, type: 'article',
      siteName: 'MoneyCal.in', locale: 'hi_IN',
      publishedTime: article.published_at, modifiedTime: article.updated_at,
      images: [{ url: image, width: 1200, height: 675, alt: article.image_alt }],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.meta_description, images: [{ url: image, alt: article.image_alt }] },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }) + ' IST';
// Discover card rule: 3-bullet highlights under headline, before image.
function splitHighlights(body: string, summary: string): { highlights: string[]; rest: string } {
  const lines = body.split('\n');
  const bullets: string[] = []; let i = 0;
  while (i < lines.length && bullets.length < 3) {
    const t = lines[i].trim();
    if (!t) { i++; continue; }
    if (t.startsWith('- ')) { bullets.push(t.slice(2)); i++; continue; }
    break;
  }
  if (bullets.length === 3) return { highlights: bullets, rest: lines.slice(i).join('\n').trimStart() };
  const sentences = summary.split(/(?<=।|\.)\s+/).filter(Boolean).slice(0, 3);
  return { highlights: sentences.length ? sentences : [summary], rest: body };
}

export default async function LearnArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getLearnArticle(slug);
  if (!article) notFound();
  const url = `${BASE_URL}/learn/${article.slug}/`;
  const image = `${url}opengraph-image`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 675 }], inLanguage: 'hi-IN', headline: article.title,
        description: article.meta_description, datePublished: article.published_at,
        dateModified: article.updated_at, mainEntityOfPage: url,
        articleSection: article.category,
        author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE_URL}/author/harsh-raj/`, sameAs: ['https://www.linkedin.com/in/harshitpatel9','https://github.com/harshraj0235'] }, publisher: { '@type': 'Organization', name: 'MoneyCal.in', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/apple-icon` } },
        citation: article.sources.map((s) => s.url),
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Learn', item: `${BASE_URL}/learn/` },
          { '@type': 'ListItem', position: 3, name: article.title, item: url },
        ],
      },
    ],
  };
  const { highlights, rest: bodyRest } = splitHighlights(article.body_markdown, article.summary_answer);
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-slate-800" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/learn/" className="hover:underline">Learn</Link> / {article.category}
      </nav>
      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{article.title}</h1>
      <p className="mt-3 text-sm text-slate-500">प्रकाशित {formatDateTime(article.published_at)} · Facts as of {formatDate(article.as_of)} · Updated {formatDateTime(article.updated_at)} · {article.category} · लेखक <Link href="/author/harsh-raj/" rel="author" className="underline">Harsh Raj</Link> (Founder &amp; Editor)</p>
      <section aria-label="मुख्य बातें" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">मुख्य बातें</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
          {highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={article.image_alt} width={1200} height={675} fetchPriority="high" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
      <div className="mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{bodyRest}</ReactMarkdown>
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">अक्सर पूछे जाने वाले सवाल</h2>
        {article.faqs.map((f) => (
          <div key={f.q} className="mt-4 rounded-xl border bg-white p-4">
            <h3 className="font-semibold text-slate-900">{f.q}</h3>
            <p className="mt-1 text-slate-700">{f.a}</p>
          </div>
        ))}
      </section>
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">आगे पढ़ें और हिसाब लगाएं</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {article.related.map((r) => (
            <li key={r.href}><Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link></li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link className="text-blue-700 underline" href="/learn/">सभी Learn courses</Link> · <Link className="text-blue-700 underline" href="/calculators/">सभी calculators</Link> · <Link className="text-blue-700 underline" href="/guides/">Daily finance khabar</Link></p>
      </section>
      <section className="mt-12 border-t pt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-800">Sources checked</h2>
        <ul className="list-disc space-y-1 pl-6">
          {article.sources.map((s) => (
            <li key={s.url}><a href={s.url} rel="noopener" className="text-blue-700 underline">{s.title || s.url}</a> — {s.publisher}</li>
          ))}
        </ul>
        <p className="mt-4">यह सामान्य शिक्षा के लिए है, निवेश या tax सलाह नहीं। नियम बदल सकते हैं; फैसला लेने से पहले official source जरूर देखें।</p>
      </section>
    </article>
  );
}
