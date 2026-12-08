import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NPSTaxBenefitVsGrowthEstimatorClient';

export const metadata: Metadata = {
  title: 'NPSTax Benefit Vs Growth Estimator',
  description: "Explore NPSTax Benefit Vs Growth Estimator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/npstax-benefit-vs-growth-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
