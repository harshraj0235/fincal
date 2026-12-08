import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinancialHabitsClient';

export const metadata: Metadata = {
  title: 'Financial Habits',
  description: "Explore Financial Habits on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/financial-habits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
