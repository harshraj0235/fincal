import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { guides, getGuide } from '@/data/guides';
import { ResponsiveAd } from '@/components/BannerAd';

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
      title: guide.og_title || guide.title,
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
      title: guide.og_title || guide.title,
      description: guide.meta_description,
      images: [{ url: image, alt: imageAlt }],
    },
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

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${BASE_URL}/guides/${guide.slug}/`;
  const image = `${url}opengraph-image`;
  const imageAlt = guide.image_alt || guide.title;
  const faqs = guide.faqs && guide.faqs.length ? guide.faqs.map((f: any) => ({ q: f.q || f.question, a: f.a || f.answer })) : [{ q: guide.title, a: guide.summary_answer }];
  // Patch 03 (corrected): explicit related first, then topic-mapped calculators
  // appended with href dedupe, cap 6. Mapping alone would be dead code because
  // every guide already carries explicit related data.
  const CALCULATOR_MAP: [RegExp, { label: string; href: string }[]][] = [
    [/mudra|business-loan|udyam|pmegp/, [
      { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
      { label: 'Business loan calculator', href: '/calculators/business-loan-calculator/' },
      { label: 'GST calculator', href: '/gst-tools/gst-calculator/' },
    ]],
    [/\bda\b|da-|8th-pay|fitment|pension|salary|vetan|arrear/, [
      { label: 'DA Tracker', href: '/da-tracker/' },
      { label: 'Salary hike calculator', href: '/calculators/salary-hike-calculator/' },
      { label: 'DA arrears calculator', href: '/calculators/da-arrears-calculator/' },
      { label: 'Income tax calculator', href: '/calculators/income-tax-calculator/' },
    ]],
    [/sona|sone|gold|hallmark/, [
      { label: 'Gram-to-tola converter', href: '/calculators/gram-to-tola-converter/' },
      { label: 'Gold loan EMI', href: '/calculators/gold-loan-emi-calculator/' },
      { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
    ]],
    [/chandi|silver/, [
      { label: 'Gram-to-tola converter', href: '/calculators/gram-to-tola-converter/' },
      { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
      { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
    ]],
    [/pm-kisan|kisan/, [
      { label: 'PM Kisan Status Tracker', href: '/pm-kisan-status/' },
      { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
      { label: 'FD calculator', href: '/calculators/fd-calculator/' },
    ]],
    [/ladli|yojana/, [
      { label: 'PM Kisan Status Tracker', href: '/pm-kisan-status/' },
      { label: 'Sarkari Yojana', href: '/schemes/' },
      { label: 'FD calculator', href: '/calculators/fd-calculator/' },
    ]],
    [/sip|mutual-fund|nps|ppf/, [
      { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
      { label: 'PPF calculator', href: '/calculators/ppf-calculator/' },
      { label: 'Income tax calculator', href: '/calculators/income-tax-calculator/' },
    ]],
    [/tax|itr|gst/, [
      { label: 'Income tax calculator', href: '/calculators/income-tax-calculator/' },
      { label: 'GST calculator', href: '/gst-tools/gst-calculator/' },
      { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
    ]],
    [/loan|emi|credit-card|bank|upi|rbi/, [
      { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
      { label: 'Home loan calculator', href: '/calculators/home-loan-calculator/' },
      { label: 'FD calculator', href: '/calculators/fd-calculator/' },
    ]],
  ];
  const topicKey = `${guide.slug} ${guide.title}`.toLowerCase();
  const mapped = CALCULATOR_MAP.find(([re]) => re.test(topicKey))?.[1] ?? [
    { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
    { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
    { label: 'Income tax calculator', href: '/calculators/income-tax-calculator/' },
  ];
  const seenHref = new Set<string>();
  const related = [...(guide.related ?? []), ...mapped]
    .filter((r) => (seenHref.has(r.href) ? false : (seenHref.add(r.href), true)))
    .slice(0, 6);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': guide.kind === 'news-explainer' ? 'NewsArticle' : 'Article',
        image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 675 }],
        inLanguage: guide.language || 'en-IN',
        headline: guide.title,
        description: guide.meta_description,
        datePublished: guide.published_at,
        dateModified: guide.updated_at,
        mainEntityOfPage: url,
        publisher: { '@type': 'Organization', name: 'MoneyCal.in', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/apple-icon` } },
        ...(guide.reviewed_by ? { author: { '@type': 'Person', name: guide.reviewed_by, url: `${BASE_URL}/author/harsh-raj/`, sameAs: ['https://www.linkedin.com/in/harshitpatel9','https://github.com/harshraj0235'] } } : { author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE_URL}/author/harsh-raj/`, image: `${BASE_URL}/images/author-harsh-raj.jpg`, jobTitle: 'Founder & Editor, MoneyCal' } }),
        articleSection: 'Finance', isAccessibleForFree: true, thumbnailUrl: image,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1'] },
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

  const { highlights, rest: bodyRest } = splitHighlights(guide.body_markdown, guide.summary_answer);
  return (
    <article className="mx-auto max-w-3xl px-4 pt-3 pb-10 text-slate-800" lang={guide.language || 'en-IN'}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {/* Breadcrumb comes from AutoBreadcrumbs in root layout; no duplicate here, keep H1 high for Discover. */}
      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{guide.title}</h1>
      <div className="mt-4 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/author-harsh-raj-v3.svg" alt="Harsh Raj, MoneyCal ke sansthapak aur sampadak" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
        <p className="text-sm text-slate-500">
          लेखक <Link href="/author/harsh-raj/" rel="author" className="font-semibold text-slate-700 underline">Harsh Raj</Link> (Founder &amp; Editor)
          <span className="block">प्रकाशित {formatDateTime(guide.published_at)} · Updated {formatDateTime(guide.updated_at)} · Facts as of {formatDate(guide.as_of)}</span>
        </p>
      </div>
      <section aria-label="मुख्य बातें" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">मुख्य बातें</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
          {highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
      </section>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={imageAlt} width={1200} height={675} fetchPriority="high" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
      <div className="guide-body mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{bodyRest}</ReactMarkdown>
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">आम सवाल</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border bg-white p-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-slate-700">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">Related calculators — apne numbers khud check karo</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {related.map((r) => (
            <li key={r.href}><Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link></li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link className="text-blue-700 underline" href="/calculators/">All calculators</Link> · <Link className="text-blue-700 underline" href="/guides/">Sab guides</Link> · <Link className="text-blue-700 underline" href="/about-us/">About MoneyCal</Link></p>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">इस topic पर और पढ़ें — संबंधित guides</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {(() => {
            const STOP = new Set(['hindi','guide','2026','2027','kaise','karein','kya','kab','mein','liye','wala','wali']);
            const cat = (s: string) => /pm-kisan|kisan|ladli|yojana/.test(s) ? 'kisan' : /8th-pay|da-|fitment|pension|salary|vetan|arrear|cpi/.test(s) ? 'da' : /sona|sone|chandi|gold|silver|hallmark/.test(s) ? 'sona' : /mudra|gst|business|udyam|pmegp|msme/.test(s) ? 'business' : /bank|upi|rbi|loan|emi|credit-card|ppf|sip|tax|itr/.test(s) ? 'bank' : 'anya';
            const myCat = cat(guide.slug);
            const tokens = new Set(guide.slug.split('-').filter((x) => x.length > 3 && !STOP.has(x)));
            const scored = [...guides].filter((g) => g.slug !== guide.slug)
              .map((g) => ({ g, score: g.slug.split('-').filter((x) => tokens.has(x)).length }))
              .sort((a, b) => b.score - a.score || +new Date(b.g.published_at) - +new Date(a.g.published_at));
            const strong = scored.filter((x) => x.score >= 2).slice(0, 4);
            const fill = scored.filter((x) => cat(x.g.slug) === myCat && !strong.includes(x));
            return [...strong, ...fill].slice(0, 4);
          })().map(({g}) => (
            <li key={g.slug}><Link href={`/guides/${g.slug}/`} className="block rounded-2xl border bg-white p-4 hover:shadow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/guides/${g.slug}.svg`} alt={g.image_alt || g.title} width={1200} height={675} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover" />
              <span className="mt-3 block font-semibold leading-snug text-slate-900">{g.title}</span>
              <span className="mt-1 block text-xs text-slate-500">{formatDate(g.published_at)}</span>
            </Link></li>
          ))}
        </ul>
      </section>
      <ResponsiveAd slot="7354124908" className="mt-10" />
      <section aria-label="MoneyCal ko preferred source banayein" className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="font-semibold text-slate-900">MoneyCal ki khabar Google me pehle dekhein</h2>
        <p className="mt-1 text-sm text-slate-600">Google Discover aur Search me MoneyCal ko apna preferred source chunein — sona bhav, DA aur PM Kisan ki taaza khabar sabse pehle milegi.</p>
        <a href="https://www.google.com/preferences/source?q=moneycal.in" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-full bg-blue-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-700">Preferred source banayein →</a>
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
