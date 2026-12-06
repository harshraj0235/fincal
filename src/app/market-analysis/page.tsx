import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MarketAnalysisClient';

export const metadata: Metadata = {
  title: "Market Analysis & Trend Insights",
  description: "Real-time market analysis, trend predictions, and expert insights for informed investment decisions. Stay ahead with comprehensive market intelligence.",
  alternates: {
    canonical: 'https://moneycal.in/market-analysis/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
