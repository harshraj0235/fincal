import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HealthInsuranceEstimatorClient';

export const metadata: Metadata = {
  title: 'Health Insurance Estimator',
  description: "Explore Health Insurance Estimator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/health-insurance-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
