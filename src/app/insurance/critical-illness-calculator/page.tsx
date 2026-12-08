import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CriticalIllnessCalculatorClient';

export const metadata: Metadata = {
  title: 'Critical Illness Calculator',
  description: "Explore Critical Illness Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/critical-illness-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
