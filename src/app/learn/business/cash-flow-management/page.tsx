import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CashFlowManagementClient';

export const metadata: Metadata = {
  title: "Cash Flow Management",
  description: "Cash flow = Money in - Money out (actual cash). Profit = Revenue - Expenses (accounting). You can be profitable but run out of cash!",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/cash-flow-management/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
