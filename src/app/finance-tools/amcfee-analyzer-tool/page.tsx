import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AMCFeeAnalyzerToolClient';

export const metadata: Metadata = {
  title: 'AMCFee Analyzer Tool',
  description: "Explore AMCFee Analyzer Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/amcfee-analyzer-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
