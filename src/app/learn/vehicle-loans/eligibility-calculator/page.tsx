import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EligibilityCalculatorClient';

export const metadata: Metadata = {
  title: 'Eligibility Calculator',
  description: "Explore Eligibility Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/eligibility-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
