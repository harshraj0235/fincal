import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MonthlyBudgetPlannerClient';

export const metadata: Metadata = {
  title: "Monthly Budget Planner India",
  description: "Create and manage your monthly budget with our comprehensive planner. Track income, expenses, and savings with detailed analysis and personalized…",
  alternates: {
    canonical: 'https://moneycal.in/tools/monthly-budget-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
