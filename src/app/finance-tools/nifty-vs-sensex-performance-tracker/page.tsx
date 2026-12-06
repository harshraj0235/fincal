import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NiftyVsSensexPerformanceTrackerClient';

export const metadata: Metadata = {
  title: "Nifty vs Sensex Performance Tracker",
  description: "Track and compare Nifty 50 vs Sensex performance. Analyze returns, volatility, and correlation between India's major stock market indices.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/nifty-vs-sensex-performance-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
