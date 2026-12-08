import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InsuranceHubClient';

export const metadata: Metadata = {
  title: 'Insurance Hub',
  description: "Explore Insurance Hub on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/insurance-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
