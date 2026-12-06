import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockCAGRCalculatorClient';

export const metadata: Metadata = {
  title: "Stock CAGR Calculator",
  description: "Calculate stock CAGR (Compound Annual Growth Rate) with detailed analysis. Understand long-term stock performance and growth potential.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/stock-cagrcalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
