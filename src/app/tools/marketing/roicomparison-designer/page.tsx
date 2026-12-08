import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ROIComparisonDesignerClient';

export const metadata: Metadata = {
  title: 'ROIComparison Designer',
  description: "Explore ROIComparison Designer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/roicomparison-designer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
