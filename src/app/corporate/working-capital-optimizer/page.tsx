import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WorkingCapitalOptimizerClient';

export const metadata: Metadata = {
  title: 'Working Capital Optimizer',
  description: "Explore Working Capital Optimizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/working-capital-optimizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
