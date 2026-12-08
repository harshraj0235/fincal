import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewsCategoryPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'News Category Page',
  description: "Explore News Category Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/news/news-category-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
