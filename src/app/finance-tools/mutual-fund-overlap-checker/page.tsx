import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundOverlapCheckerClient';

export const metadata: Metadata = {
  title: 'Mutual Fund Overlap Checker',
  description: "Explore Mutual Fund Overlap Checker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-overlap-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
