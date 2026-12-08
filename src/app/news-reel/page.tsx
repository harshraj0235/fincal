import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewsReelClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'News Reel',
  description: "Explore News Reel on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/news-reel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
