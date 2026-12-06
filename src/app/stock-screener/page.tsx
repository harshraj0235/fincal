import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockScreenerClient';

export const metadata: Metadata = {
  title: "Advanced Stock Screener",
  description: "Comprehensive stock screening tool with real-time data, advanced filters, and detailed analysis. Find the best stocks based on your investment criteria.",
  alternates: {
    canonical: 'https://moneycal.in/stock-screener/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
