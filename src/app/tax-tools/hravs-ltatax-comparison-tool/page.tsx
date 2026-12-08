import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HRAvsLTATaxComparisonToolClient';

export const metadata: Metadata = {
  title: 'HRAvs LTATax Comparison Tool',
  description: "Explore HRAvs LTATax Comparison Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/hravs-ltatax-comparison-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
