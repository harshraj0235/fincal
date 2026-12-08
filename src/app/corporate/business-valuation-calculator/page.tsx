import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BusinessValuationCalculatorClient';

export const metadata: Metadata = {
  title: 'Business Valuation Calculator',
  description: "Explore Business Valuation Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/business-valuation-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
