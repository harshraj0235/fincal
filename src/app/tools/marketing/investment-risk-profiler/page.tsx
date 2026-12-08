import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestmentRiskProfilerClient';

export const metadata: Metadata = {
  title: 'Investment Risk Profiler',
  description: "Explore Investment Risk Profiler on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/investment-risk-profiler/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
