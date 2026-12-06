import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HealthInsuranceGuideClient';

export const metadata: Metadata = {
  title: "Health Insurance: Protect Against Medical Bankruptcy",
  description: "Real Stat: 60% of bankruptcies in India are due to medical expenses. One hospitalization can wipe out 10 years of savings.",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/health-insurance-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
