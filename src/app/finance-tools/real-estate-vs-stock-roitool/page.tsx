import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RealEstateVsStockROIToolClient';

export const metadata: Metadata = {
  title: "Real Estate vs Stock ROI Tool",
  description: "Compare Real Estate and Stock Market investment returns. Analyze rental income, dividends, maintenance costs, and taxes to choose the optimal investment…",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/real-estate-vs-stock-roitool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
