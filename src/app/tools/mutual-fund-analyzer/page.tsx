import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundAnalyzerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Performance Analyzer",
  description: "Analyze your mutual fund performance, calculate returns, expenses, and get data-driven recommendations for better investment decisions.",
  alternates: {
    canonical: 'https://moneycal.in/tools/mutual-fund-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
