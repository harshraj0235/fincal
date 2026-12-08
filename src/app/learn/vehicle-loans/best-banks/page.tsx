import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BestBanksClient';

export const metadata: Metadata = {
  title: 'Best Banks',
  description: "Explore Best Banks on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/best-banks/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
