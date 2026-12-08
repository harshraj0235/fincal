import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CashFlowNetWorthClient';

export const metadata: Metadata = {
  title: 'Cash Flow Net Worth',
  description: "Explore Cash Flow Net Worth on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/cash-flow-net-worth/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
