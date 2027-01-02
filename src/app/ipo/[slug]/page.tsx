import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import IpoDetailClient from '../ipo-detail/IpoDetailClient';
import { allIpoData } from '@/services/ipoApi';
import { ipoPosts, getIpoPost } from '@/data/ipo-posts';
import { ResponsiveAd } from '@/components/BannerAd';

const BASE_URL = 'https://moneycal.in';
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = new Set<string>();
  ipoPosts.forEach((p) => slugs.add(p.slug));
  allIpoData.forEach((ipo) => ipo?.slug && slugs.add(ipo.slug));
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getIpoPost(slug);
  if (post) {
    const url = `${BASE_URL}/ipo/${post.slug}/`;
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
  const ipo = allIpoData.find((i) => i.slug === slug);
  if (!ipo) return { title: 'IPO Not Found | MoneyCal' };
  const fullTitle = `${ipo.name} IPO: price band, lot size, dates`;
  const title = fullTitle.length <= 65 ? fullTitle : `${ipo.name} IPO details Hindi me`.slice(0, 65);
  const description = `${ipo.name} ${ipo.type} IPO (${ipo.sector}) Hindi me: price band ${ipo.priceBand}, lot size ${ipo.lotSize} shares, open ${ipo.openDate}, close ${ipo.closeDate}, allotment ${ipo.allotmentDate}. GMP unofficial hai, salah nahi.`.slice(0, 160);
  const url = `${BASE_URL}/ipo/${ipo.slug}/`;
  const imageUrl = `${url}opengraph-image`;
  return {
    title, description, alternates: { canonical: url },
    keywords: [`${ipo.name} IPO`, `${ipo.name} IPO GMP`, `${ipo.name} IPO allotment`],
    openGraph: { title, description, url, siteName: 'MoneyCal.in', locale: 'hi_IN', type: 'article', authors: ['https://moneycal.in/author/harsh-raj/'], images: [{ url: imageUrl, width: 1200, height: 675, alt: `${ipo.name} IPO Hindi jankari MoneyCal` }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: imageUrl, alt: `${ipo.name} IPO Hindi jankari MoneyCal` }] },
  };
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default async function IpoSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getIpoPost(slug);
  if (!post) {
    // Legacy programmatic IPO detail pages keep rendering as before.
    const ipo = allIpoData.find((i) => i.slug === slug);
    if (!ipo) notFound();
    const related = allIpoData
      .filter((item) => item.slug !== ipo.slug)
      .slice(0, 6)
      .map(({ id, slug: s, name, type, expectedGmp }) => ({ id, slug: s, name, type, expectedGmp }));
    const url = `${BASE_URL}/ipo/${ipo.slug}/`;
    const image = `${url}opengraph-image`;
    const statusHindi = ipo.status === 'Open' ? 'abhi khula hai' : ipo.status === 'Upcoming' ? 'aane wala hai' : 'band ho chuka hai';
    const faqs = [
      { q: `${ipo.name} IPO ka price band aur lot size kya hai?`, a: `Price band ${ipo.priceBand} hai aur ek lot me ${ipo.lotSize} shares hain. Issue size ${ipo.issueSize} hai aur listing ${ipo.listingExchange} par hai.` },
      { q: `${ipo.name} IPO ki important dates kya hain?`, a: `Open ${ipo.openDate}, close ${ipo.closeDate}, allotment ${ipo.allotmentDate} aur listing ${ipo.listingDate} hai. Dates badal sakti hain, apply se pehle exchange/registrar notice zaroor check karein.` },
      { q: `${ipo.name} IPO ka GMP kitna hai, kya ispar bharosa karein?`, a: `Page par dikh raha GMP ₹${ipo.expectedGmp} (${ipo.expectedGmpPercentage}%) sirf unofficial grey-market sanket hai. Ye regulated nahi hai aur listing gain ki koi guarantee nahi deta.` },
      { q: `Kya ${ipo.name} IPO me apply karna chahiye?`, a: `MoneyCal apply ya na apply ki salah nahi deta. Company ka RHP, financials aur risk factors padhein aur apne financial advisor se raay lein. IPO me paisa bazaar jokhim ke adheen hai.` },
    ];
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'NewsArticle', image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 675 }], thumbnailUrl: image, inLanguage: 'hi-IN',
          headline: `${ipo.name} IPO: price band, lot size, dates`.slice(0, 65),
          description: `${ipo.name} ${ipo.type} IPO Hindi jankari: price band ${ipo.priceBand}, lot ${ipo.lotSize}, allotment ${ipo.allotmentDate}.`,
          datePublished: '2026-12-27', dateModified: '2027-01-01', mainEntityOfPage: url,
          articleSection: 'IPO', isAccessibleForFree: true,
          author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE_URL}/author/harsh-raj/`, sameAs: ['https://www.linkedin.com/in/harshitpatel9', 'https://github.com/harshraj0235'] },
          publisher: { '@type': 'Organization', name: 'MoneyCal.in', url: BASE_URL, logo: { '@type': 'ImageObject', url: `${BASE_URL}/apple-icon` } },
        },
        { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'IPO', item: `${BASE_URL}/ipo/` },
            { '@type': 'ListItem', position: 3, name: `${ipo.name} IPO`, item: url },
          ],
        },
      ],
    };
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <IpoDetailClient ipo={ipo} related={related} />
        <section className="mx-auto max-w-3xl px-4 pb-16 text-slate-800" lang="hi-IN">
          <h2 className="text-2xl font-bold text-slate-900">{ipo.name} IPO ek nazar me</h2>
          <p className="mt-2 text-sm text-slate-500">लेखक <Link href="/author/harsh-raj/" rel="author" className="underline">Harsh Raj</Link> · Updated 1 January 2027 · {ipo.type} IPO · {ipo.sector}</p>
          <p className="mt-4 leading-relaxed">{ipo.name} ka {ipo.type} IPO {statusHindi}. {ipo.sector} sector ki is company ka issue size {ipo.issueSize} hai, price band {ipo.priceBand} rakha gaya hai aur retail ke liye ek lot me {ipo.lotSize} shares milte hain. Registrar {ipo.registrar} hai. Neeche ki table me saari important dates aur subscription ek jagah di gayi hai taaki aap bina idhar-udhar bhatke faisla lene se pehle RHP se milan kar sakein.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <tbody>
                {[['Price band', ipo.priceBand], ['Lot size', `${ipo.lotSize} shares`], ['Issue size', ipo.issueSize], ['Open date', ipo.openDate], ['Close date', ipo.closeDate], ['Allotment date', ipo.allotmentDate], ['Listing date', ipo.listingDate], ['Listing exchange', ipo.listingExchange], ['Registrar', ipo.registrar], ['Subscription (total)', `${ipo.subscriptionStatus.total}x`], ['GMP (unofficial)', `₹${ipo.expectedGmp} (${ipo.expectedGmpPercentage}%)`]].map(([k, v]) => (
                  <tr key={k}><th className="border bg-slate-100 p-2 text-left">{k}</th><td className="border p-2">{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="mt-10 text-2xl font-semibold text-slate-900">अक्सर पूछे जाने वाले सवाल</h2>
          {faqs.map((f) => (
            <div key={f.q} className="mt-4 rounded-xl border bg-white p-4">
              <h3 className="font-semibold text-slate-900">{f.q}</h3>
              <p className="mt-1 text-slate-700">{f.a}</p>
            </div>
          ))}
          <p className="mt-8 text-sm">
            <Link className="text-blue-700 underline" href="/ipo/">सभी IPO पोस्ट</Link> ·{' '}
            <Link className="text-blue-700 underline" href="/ipo/ipo-allotment-status-kaise-check-karein/">Allotment status kaise check karein</Link> ·{' '}
            <Link className="text-blue-700 underline" href="/ipo/ipo-gmp-kya-hota-hai-dekhkar-apply-karein-kya/">GMP kya hota hai</Link> ·{' '}
            <Link className="text-blue-700 underline" href="/calculators/">सभी calculators</Link> ·{' '}
            <Link className="text-blue-700 underline" href="/guides/">Daily finance khabar</Link>
          </p>
          <p className="mt-6 border-t pt-4 text-sm text-slate-600">Disclaimer: यह सामान्य जानकारी है, निवेश सलाह नहीं। MoneyCal SEBI-पंजीकृत सलाहकार नहीं है। GMP अनौपचारिक grey market का संकेत मात्र है, कोई गारंटी नहीं। आवेदन से पहले कंपनी का RHP पढ़ें।</p>
        </section>
      </>
    );
  }
  const url = `${BASE_URL}/ipo/${post.slug}/`;
  const image = `${url}opengraph-image`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle', image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 675 }], thumbnailUrl: image, inLanguage: 'hi-IN', headline: post.title,
        description: post.meta_description, datePublished: post.published_at,
        dateModified: post.updated_at, mainEntityOfPage: url,
        articleSection: 'IPO', isAccessibleForFree: true,
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1'] },
        author: { '@type': 'Person', name: 'Harsh Raj', url: `${BASE_URL}/author/harsh-raj/`, sameAs: ['https://www.linkedin.com/in/harshitpatel9', 'https://github.com/harshraj0235'] },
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
          { '@type': 'ListItem', position: 2, name: 'IPO', item: `${BASE_URL}/ipo/` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-slate-800" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/ipo/" className="hover:underline">IPO</Link>
      </nav>
      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{post.title}</h1>
      <p className="mt-3 text-sm text-slate-500">प्रकाशित {formatDate(post.published_at)} · Updated {formatDate(post.updated_at)} · लेखक <Link href="/author/harsh-raj/" rel="author" className="underline">Harsh Raj</Link></p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={post.image_alt} width={1200} height={675} fetchPriority="high" className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
      <p className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-4 text-base">{post.summary_answer}</p>
      <div className="mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body_markdown}</ReactMarkdown>
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900">अक्सर पूछे जाने वाले सवाल</h2>
        {post.faqs.map((f) => (
          <div key={f.q} className="mt-4 rounded-xl border bg-white p-4">
            <h3 className="font-semibold text-slate-900">{f.q}</h3>
            <p className="mt-1 text-slate-700">{f.a}</p>
          </div>
        ))}
      </section>
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">आगे पढ़ो</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {post.related.map((r) => (
            <li key={r.href}><Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link></li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link className="text-blue-700 underline" href="/ipo/">सभी IPO पोस्ट</Link> · <Link className="text-blue-700 underline" href="/calculators/">सभी calculators</Link> · <Link className="text-blue-700 underline" href="/guides/">Daily finance khabar</Link></p>
      </section>
      <ResponsiveAd slot="7354124908" className="mt-10" />
      <section className="mt-12 border-t pt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-800">Sources checked</h2>
        <ul className="list-disc space-y-1 pl-6">
          {post.sources.map((s) => (
            <li key={s.url}><a href={s.url} rel="noopener" className="text-blue-700 underline">{s.title || s.url}</a> — {s.publisher}</li>
          ))}
        </ul>
        <p className="mt-4">Disclaimer: यह सामान्य जानकारी है, निवेश सलाह नहीं। IPO निवेश बाज़ार जोखिम के अधीन है। आवेदन से पहले कंपनी का RHP पढ़ें और अपने वित्तीय सलाहकार से राय लें। GMP अनौपचारिक grey market का संकेत मात्र है, कोई गारंटी नहीं।</p>
      </section>
    </article>
  );
}
