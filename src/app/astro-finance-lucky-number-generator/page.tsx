import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceLuckyNumberGeneratorClient';

export const metadata: Metadata = {
  title: 'Astro Finance Lucky Number Generator',
  description: "Explore Astro Finance Lucky Number Generator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-lucky-number-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
