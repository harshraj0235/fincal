import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './OnlineBankingGuideClient';

export const metadata: Metadata = {
  title: 'Online Banking Guide',
  description: "Explore Online Banking Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/online-banking-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
