import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PortfolioAnalyzerClient';

export const metadata: Metadata = {
  title: "Portfolio Analyzer",
  description: "Analyze your investment portfolio performance, assess risk levels, and get optimization recommendations for better returns.",
  alternates: {
    canonical: 'https://moneycal.in/tools/portfolio-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
