import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GovernmentSchemePostClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Government Scheme Post',
  description: "Explore Government Scheme Post on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/government-scheme-post/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
