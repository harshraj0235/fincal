import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxSimplifierClient';

export const metadata: Metadata = {
  title: 'Tax Simplifier',
  description: "Explore Tax Simplifier on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tax-simplifier/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
