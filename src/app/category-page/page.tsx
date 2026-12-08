import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CategoryPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Category Page',
  description: "Explore Category Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/category-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
