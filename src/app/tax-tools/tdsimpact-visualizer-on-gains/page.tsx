import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TDSImpactVisualizerOnGainsClient';

export const metadata: Metadata = {
  title: 'TDSImpact Visualizer On Gains',
  description: "Explore TDSImpact Visualizer On Gains on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/tdsimpact-visualizer-on-gains/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
