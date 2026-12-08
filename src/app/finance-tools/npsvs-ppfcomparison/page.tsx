import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NPSVsPPFComparisonClient';

export const metadata: Metadata = {
  title: 'NPSVs PPFComparison',
  description: "Explore NPSVs PPFComparison on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/npsvs-ppfcomparison/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
