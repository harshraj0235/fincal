import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestmentTimelineVisualizerClient';

export const metadata: Metadata = {
  title: "Investment Timeline Visualizer",
  description: "Visualize your investment journey and plan your financial milestones. Track your wealth growth, set goals, and see your path to financial freedom with…",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/investment-timeline-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
