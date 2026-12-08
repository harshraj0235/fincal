import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { INDIAN_CITIES, SILVER_CITIES } from '@/data/market/marketData';
import { newsCategories } from '@/data/newsCategories';

// We import the clients lazily or directly.
import MetalRateGuide from '@/components/market/MetalRateGuide';
import NewsCategoryPageClient from '../news/news-category-page/NewsCategoryPageClient';

export async function generateStaticParams() {
  const params: { slug: string }[] = [];

  // Add Gold routes
  INDIAN_CITIES.forEach(city => {
    params.push({ slug: city.slug });
  });

  // Add Silver routes
  SILVER_CITIES.forEach(city => {
    params.push({ slug: city.slug });
  });

  // Add News Categories
  newsCategories.forEach(cat => {
    params.push({ slug: cat.slug });
  });

  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const goldCity = INDIAN_CITIES.find(c => c.slug === slug);
  if (goldCity) {
    return {
      title: `Gold Rate in ${goldCity.name} Today: How It's Set and Your Final Bill`,
      description: `How the gold rate in ${goldCity.name} is set, where to check the official daily benchmark, and a calculator for the final jewellery bill with making charges and 3% GST.`,
      keywords: goldCity.keywords.join(', '),
      alternates: { canonical: `https://moneycal.in/${slug}/` }
    };
  }

  const silverCity = SILVER_CITIES.find(c => c.slug === slug);
  if (silverCity) {
    return {
      title: `Silver Rate in ${silverCity.name} Today: How It's Set and Your Final Bill`,
      description: `How the silver rate in ${silverCity.name} is set, where to check the official daily benchmark, and a calculator for the final bill with making charges and 3% GST.`,
      keywords: silverCity.keywords.join(', '),
      alternates: { canonical: `https://moneycal.in/${slug}/` }
    };
  }

  const newsCat = newsCategories.find(c => c.slug === slug);
  if (newsCat) {
    return {
      title: `${newsCat.name} News | MoneyCal India`,
      description: newsCat.description,
      alternates: { canonical: `https://moneycal.in/${slug}/` }
    };
  }

  return { title: 'Not Found | MoneyCal' };
}

export default async function TopLevelDynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const isGold = INDIAN_CITIES.some(c => c.slug === slug);
  const isSilver = SILVER_CITIES.some(c => c.slug === slug);
  const isNewsCat = newsCategories.some(c => c.slug === slug);

  if (!isGold && !isSilver && !isNewsCat) {
    notFound();
  }

  if (isNewsCat) {
    return <NewsCategoryPageClient />;
  }

  const goldCity = INDIAN_CITIES.find((c) => c.slug === slug);
  const silverCity = SILVER_CITIES.find((c) => c.slug === slug);
  return <MetalRateGuide metal={goldCity ? 'gold' : 'silver'} city={goldCity ?? INDIAN_CITIES.find((c) => c.id === silverCity!.id)} />;
}
