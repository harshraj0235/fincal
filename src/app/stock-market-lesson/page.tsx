import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockMarketLessonClient';

export const metadata: Metadata = {
  title: "What is Stock Market?",
  description: "Learn the basic definition of stock market and understand its importance in the financial world.",
  alternates: {
    canonical: 'https://moneycal.in/stock-market-lesson/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
