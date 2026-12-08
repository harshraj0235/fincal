import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LongTermCapitalGainsEstimatorClient';

export const metadata: Metadata = {
  title: 'Long Term Capital Gains Estimator',
  description: "Explore Long Term Capital Gains Estimator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/long-term-capital-gains-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
