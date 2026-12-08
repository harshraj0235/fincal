import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundTrackerClient';

export const metadata: Metadata = {
  title: 'Mutual Fund Tracker',
  description: "Explore Mutual Fund Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
