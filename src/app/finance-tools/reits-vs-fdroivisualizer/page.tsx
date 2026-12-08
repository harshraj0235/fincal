import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './REITsVsFDROIVisualizerClient';

export const metadata: Metadata = {
  title: 'REITs Vs FDROIVisualizer',
  description: "Explore REITs Vs FDROIVisualizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/reits-vs-fdroivisualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
