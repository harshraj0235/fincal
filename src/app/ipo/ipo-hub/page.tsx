import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IpoHubClient';
import { ipoHubData } from '../ipoSummaries';

export const metadata: Metadata = {
  title: 'Ipo Hub',
  description: "Explore Ipo Hub on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/ipo/ipo-hub/'
  }
};

export default function Page() {
  return <ClientComponent initialData={ipoHubData()} />;
}
