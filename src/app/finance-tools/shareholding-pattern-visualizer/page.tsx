import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ShareholdingPatternVisualizerClient';

export const metadata: Metadata = {
  title: 'Shareholding Pattern Visualizer',
  description: "Explore Shareholding Pattern Visualizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/shareholding-pattern-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
