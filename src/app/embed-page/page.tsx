import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmbedPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Embed Page',
  description: "Explore Embed Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/embed-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
