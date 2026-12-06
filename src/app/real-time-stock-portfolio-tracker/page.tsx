import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RealTimeStockPortfolioTrackerClient';

export const metadata: Metadata = {
  title: "Real-Time Stock Portfolio Tracker",
  description: "Monitor your BSE/NSE investments in real-time. Track gains, losses, and portfolio value with live stock prices from Indian markets.",
  alternates: {
    canonical: 'https://moneycal.in/real-time-stock-portfolio-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
