import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TopSectorAllocationAnalyzerClient';

export const metadata: Metadata = {
  title: 'Top Sector Allocation Analyzer',
  description: "Explore Top Sector Allocation Analyzer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/top-sector-allocation-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
