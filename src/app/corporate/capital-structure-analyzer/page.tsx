import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CapitalStructureAnalyzerClient';

export const metadata: Metadata = {
  title: 'Capital Structure Analyzer',
  description: "Explore Capital Structure Analyzer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/capital-structure-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
