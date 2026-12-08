import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CoreMarketConceptsClient';

export const metadata: Metadata = {
  title: 'Core Market Concepts',
  description: "Explore Core Market Concepts on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/core-market-concepts/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
