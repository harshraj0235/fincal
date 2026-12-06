import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundRiskAnalyzerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Risk Analyzer",
  description: "Analyze the risk profile of mutual funds and understand potential losses, volatility, and suitability.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-risk-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
