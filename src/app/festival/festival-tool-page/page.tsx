import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalToolPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Festival Tool Page',
  description: "Explore Festival Tool Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/festival/festival-tool-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
