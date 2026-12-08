import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GovernmentSchemesClient';

export const metadata: Metadata = {
  title: 'Government Schemes',
  description: "Explore Government Schemes on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/government-schemes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
