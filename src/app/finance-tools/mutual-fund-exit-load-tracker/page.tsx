import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundExitLoadTrackerClient';

export const metadata: Metadata = {
  title: 'Mutual Fund Exit Load Tracker',
  description: "Explore Mutual Fund Exit Load Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-exit-load-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
