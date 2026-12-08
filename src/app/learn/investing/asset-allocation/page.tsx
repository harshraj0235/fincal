import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AssetAllocationClient';

export const metadata: Metadata = {
  title: 'Asset Allocation',
  description: "Explore Asset Allocation on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/asset-allocation/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
