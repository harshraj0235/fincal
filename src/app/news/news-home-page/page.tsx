import React, { Suspense } from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewsHomePageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'News Home Page',
  description: "Explore News Home Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/news/news-home-page/'
  }
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div></div>}>
      <ClientComponent />
    </Suspense>
  );
}
