import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxCalculatorClient';

export const metadata: Metadata = {
  title: "Income Tax Calculator",
  description: "Calculate your income tax liability and find the best tax-saving opportunities. Compare old vs new tax regime and get personalized recommendations for tax…",
  alternates: {
    canonical: 'https://moneycal.in/tools/tax-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
