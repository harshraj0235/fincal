import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExpenseRatioImpactVisualToolClient';

export const metadata: Metadata = {
  title: 'Expense Ratio Impact Visual Tool',
  description: "Explore Expense Ratio Impact Visual Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/expense-ratio-impact-visual-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
