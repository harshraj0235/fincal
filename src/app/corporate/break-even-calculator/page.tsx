import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BreakEvenCalculatorClient';

export const metadata: Metadata = {
  title: 'Break Even Calculator',
  description: "Explore Break Even Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/break-even-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
