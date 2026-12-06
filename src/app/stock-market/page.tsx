import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockMarketClient';

export const metadata: Metadata = {
  title: "Stock Market Course",
  description: "India's most comprehensive stock market education platform. Learn everything from beginner to expert level and enhance your investment knowledge with our…",
  alternates: {
    canonical: 'https://moneycal.in/stock-market/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
