import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinancialIndependenceClient';

export const metadata: Metadata = {
  title: 'Financial Independence',
  description: "Explore Financial Independence on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/financial-independence/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
