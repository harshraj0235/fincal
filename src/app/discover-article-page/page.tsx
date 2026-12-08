import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DiscoverArticlePageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Discover Article Page',
  description: "Explore Discover Article Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/discover-article-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
