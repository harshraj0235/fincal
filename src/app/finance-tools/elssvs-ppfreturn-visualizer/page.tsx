import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ELSSVsPPFReturnVisualizerClient';

export const metadata: Metadata = {
  title: 'ELSSVs PPFReturn Visualizer',
  description: "Explore ELSSVs PPFReturn Visualizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/elssvs-ppfreturn-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
