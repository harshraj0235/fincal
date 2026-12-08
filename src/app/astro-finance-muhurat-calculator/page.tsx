import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceMuhuratCalculatorClient';

export const metadata: Metadata = {
  title: 'Astro Finance Muhurat Calculator',
  description: "Explore Astro Finance Muhurat Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-muhurat-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
