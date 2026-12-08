import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GKTopicPageClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'GKTopic Page',
  description: "Explore GKTopic Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gk/gktopic-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
