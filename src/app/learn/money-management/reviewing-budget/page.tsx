import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ReviewingBudgetClient';

export const metadata: Metadata = {
  title: "Reviewing & Adjusting Your Budget",
  description: "Creating a budget is just 20% of the work. The other 80% is reviewing and adjusting it monthly.",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/reviewing-budget/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
