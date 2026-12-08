import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxBucketVisualizerClient';

export const metadata: Metadata = {
  title: 'Tax Bucket Visualizer',
  description: "Explore Tax Bucket Visualizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/tax-bucket-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
