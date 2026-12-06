import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PortfolioDiversificationVisualizerClient';

export const metadata: Metadata = {
  title: "Portfolio Diversification Visualizer",
  description: "Visualize and analyze your portfolio diversification with comprehensive asset allocation insights.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/portfolio-diversification-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
