import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IndexFundsETFsClient';

export const metadata: Metadata = {
  title: 'Index Funds ETFs',
  description: "Explore Index Funds ETFs on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/index-funds-etfs/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
