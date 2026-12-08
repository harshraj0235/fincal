import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BudgetingGuideClient';

export const metadata: Metadata = {
  title: 'Budgeting Guide',
  description: "Explore Budgeting Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/budgeting-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
