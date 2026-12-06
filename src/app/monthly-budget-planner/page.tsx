import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MonthlyBudgetPlannerClient';

export const metadata: Metadata = {
  title: "Monthly Budget Planner",
  description: "Plan and track your monthly budget effectively. Compare planned vs actual expenses and stay on track with your financial goals.",
  alternates: {
    canonical: 'https://moneycal.in/monthly-budget-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
