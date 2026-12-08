import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MonthlyBudgetTrackerClient';

export const metadata: Metadata = {
  title: 'Monthly Budget Tracker',
  description: "Explore Monthly Budget Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/monthly-budget-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
