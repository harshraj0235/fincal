import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './VacationBudgetPlannerClient';

export const metadata: Metadata = {
  title: "Vacation Budget Planner",
  description: "Plan and track your vacation expenses with our comprehensive budget planner. Calculate costs for flights, accommodation, food, activities, and more.",
  alternates: {
    canonical: 'https://moneycal.in/vacation-budget-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
