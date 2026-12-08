import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AssetAllocationToolClient';

export const metadata: Metadata = {
  title: 'Asset Allocation Tool',
  description: "Explore Asset Allocation Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/asset-allocation-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
