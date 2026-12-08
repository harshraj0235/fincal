import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockMarketBasicsClient';

export const metadata: Metadata = {
  title: 'Stock Market Basics',
  description: "Explore Stock Market Basics on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/stock-market-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
