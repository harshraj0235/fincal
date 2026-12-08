import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxBenefitsClient';

export const metadata: Metadata = {
  title: 'Tax Benefits',
  description: "Explore Tax Benefits on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/tax-benefits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
