import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BudgetCalculatorClient';

export const metadata: Metadata = {
  title: "Budget Calculator",
  description: "Create and manage your monthly budget with comprehensive tracking, analysis, and personalized recommendations for better financial health.",
  alternates: {
    canonical: 'https://moneycal.in/tools/budget-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
