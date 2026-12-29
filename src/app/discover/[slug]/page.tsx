import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DiscoverArticlePageClient from '../../discover-article-page/DiscoverArticlePageClient';

// We only need the metadata types for routing and SEO
import { discoverMetadata } from '@/data/discover/metadata';

// DEPLOY FIX 2026-12-29: legacy /discover articles are noindex and were
// removed from the sitemap on 2026-12-27. Generating ~441 static pages here
// cost ~2,205 files (5 per page) and pushed Cloudflare Pages over its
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
  const article = discoverMetadata.find(a => a.slug === resolvedParams.slug);
  
  if (!article) {
    return { title: 'Article Not Found | MoneyCal' };
  }

  const title = `${article.title} | MoneyCal Discover`;
  const description = article.snippet || article.title;
  const url = `https://moneycal.in/discover/${article.slug}/`;
  const imageUrl = `https://moneycal.in${article.coverImage}`;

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

export default async function DiscoverArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const article = discoverMetadata.find(a => a.slug === resolvedParams.slug);
  
  if (!article) {
    notFound();
  }

  return <DiscoverArticlePageClient />;
}
