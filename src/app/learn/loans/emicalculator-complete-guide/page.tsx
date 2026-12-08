import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EMICalculatorCompleteGuideClient';

export const metadata: Metadata = {
  title: 'EMICalculator Complete Guide',
  description: "Explore EMICalculator Complete Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/emicalculator-complete-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
