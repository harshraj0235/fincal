import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HomeInsuranceEstimatorClient';

export const metadata: Metadata = {
  title: 'Home Insurance Estimator',
  description: "Explore Home Insurance Estimator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/home-insurance-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
