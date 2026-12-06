import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './80CDeductionBucketVisualizerClient';

export const metadata: Metadata = {
  title: "80C Deduction Bucket Visualizer",
  description: "Visualize and optimize your Section 80C investments to maximize tax savings",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/80cdeduction-bucket-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
