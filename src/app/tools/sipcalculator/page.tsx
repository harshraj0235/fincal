import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPCalculatorClient';

export const metadata: Metadata = {
  title: 'SIPCalculator',
  description: "Explore SIPCalculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/sipcalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
