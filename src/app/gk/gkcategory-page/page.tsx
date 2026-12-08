import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GKCategoryPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'GKCategory Page',
  description: "Explore GKCategory Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gk/gkcategory-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
