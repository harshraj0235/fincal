import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BusinessFinancialStatementsClient';

export const metadata: Metadata = {
  title: "Financial Statements",
  description: "P&L (Profit & Loss) = Income Statement. Shows: Revenue (sales) - COGS (direct costs) = Gross Profit.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/business-financial-statements/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
