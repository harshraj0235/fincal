import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundPerformanceTrackerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Performance Tracker",
  description: "Track and analyze your mutual fund performance over time with detailed insights and comparisons.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-performance-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
