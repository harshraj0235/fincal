import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsArticlePageClient from '../news-article-page/NewsArticlePageClient';

import { contentRegistry } from '@/cms-content/contentRegistry';

// DEPLOY FIX 2026-12-29: legacy /news articles are noindex and were removed
// from the sitemap on 2026-12-27. Generating ~372 static pages here cost
// ~1,860 files (5 per page) and pushed Cloudflare Pages over its
// 20,000-file deployment limit, blocking ALL deploys. Static generation is
// disabled: these legacy URLs now return the site 404 instead of a static
// page. Quality sections (guides/jobs/schemes/rates/calculators/learn)
// unaffected.
export const dynamicParams = false;

export async function generateStaticParams() {
  // output:'export' forbids an empty array, so generate exactly one slug;
  // it matches no article, so the page renders notFound() (the site 404).
  return [{ slug: 'legacy-archive' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const article = contentRegistry.find(a => a.slug === resolvedParams.slug);
  
  if (!article) {
    return { title: 'News Not Found | MoneyCal' };
  }

  const title = `${article.title} | MoneyCal News`;
  const description = article.excerpt || article.title;
  const url = `https://moneycal.in/news/${article.slug}/`;
  const imageUrl = article.image;

  return {
    title,
    description,
    robots: { index: false, follow: true },

    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'MoneyCal India',
      locale: 'en_IN',
      type: 'article',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    }
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = contentRegistry.find(a => a.slug === resolvedParams.slug);
  
  if (!article) {
    notFound();
  }

  return <NewsArticlePageClient />;
}
