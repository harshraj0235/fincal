import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockMarketBasicsClient';

export const metadata: Metadata = {
  title: "Stock Market Basics for Indians",
  description: "The stock market is a marketplace where shares (ownership pieces) of publicly listed companiesare bought and sold.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/stock-market-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
