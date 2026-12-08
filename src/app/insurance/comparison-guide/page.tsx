import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ComparisonGuideClient';

export const metadata: Metadata = {
  title: 'Comparison Guide',
  description: "Explore Comparison Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/comparison-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
