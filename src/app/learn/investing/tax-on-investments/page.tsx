import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxOnInvestmentsClient';

export const metadata: Metadata = {
  title: 'Tax On Investments',
  description: "Explore Tax On Investments on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/tax-on-investments/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
