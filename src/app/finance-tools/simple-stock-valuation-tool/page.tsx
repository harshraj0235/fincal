import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SimpleStockValuationToolClient';

export const metadata: Metadata = {
  title: 'Simple Stock Valuation Tool',
  description: "Explore Simple Stock Valuation Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/simple-stock-valuation-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
