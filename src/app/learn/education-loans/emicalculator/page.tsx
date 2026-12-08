import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EMICalculatorClient';

export const metadata: Metadata = {
  title: 'EMICalculator',
  description: "Explore EMICalculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/emicalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
