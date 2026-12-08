import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankReturnsOptimizerClient';

export const metadata: Metadata = {
  title: 'Bank Returns Optimizer',
  description: "Explore Bank Returns Optimizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/bank-returns-optimizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
