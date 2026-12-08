import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPDelayVisualizerClient';

export const metadata: Metadata = {
  title: 'SIPDelay Visualizer',
  description: "Explore SIPDelay Visualizer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/sipdelay-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
