import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TermInsurancePlannerClient';

export const metadata: Metadata = {
  title: 'Term Insurance Planner',
  description: "Explore Term Insurance Planner on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/term-insurance-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
