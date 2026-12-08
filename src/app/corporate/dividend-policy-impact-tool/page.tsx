import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DividendPolicyImpactToolClient';

export const metadata: Metadata = {
  title: 'Dividend Policy Impact Tool',
  description: "Explore Dividend Policy Impact Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/dividend-policy-impact-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
