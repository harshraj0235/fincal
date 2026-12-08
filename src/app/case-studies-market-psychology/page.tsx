import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CaseStudiesMarketPsychologyClient';

export const metadata: Metadata = {
  title: 'Case Studies Market Psychology',
  description: "Explore Case Studies Market Psychology on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/case-studies-market-psychology/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
