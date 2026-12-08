import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StockSplitAdjustedROICalculatorClient';

export const metadata: Metadata = {
  title: 'Stock Split Adjusted ROICalculator',
  description: "Explore Stock Split Adjusted ROICalculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/stock-split-adjusted-roicalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
