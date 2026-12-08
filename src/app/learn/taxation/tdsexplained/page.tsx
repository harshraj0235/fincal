import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TDSExplainedClient';

export const metadata: Metadata = {
  title: 'TDSExplained',
  description: "Explore TDSExplained on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/tdsexplained/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
