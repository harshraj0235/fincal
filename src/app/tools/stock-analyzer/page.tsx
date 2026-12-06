import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockAnalyzerClient';

export const metadata: Metadata = {
  title: "Stock Performance Analyzer",
  description: "Analyze stock performance, calculate risk-reward ratios, and get data-driven investment recommendations for better trading decisions.",
  alternates: {
    canonical: 'https://moneycal.in/tools/stock-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
