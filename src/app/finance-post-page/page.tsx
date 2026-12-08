import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinancePostPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Finance Post Page',
  description: "Explore Finance Post Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-post-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
