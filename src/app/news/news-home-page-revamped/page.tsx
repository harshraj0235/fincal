import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewsHomePageRevampedClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'News Home Page Revamped',
  description: "Explore News Home Page Revamped on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/news/news-home-page-revamped/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
