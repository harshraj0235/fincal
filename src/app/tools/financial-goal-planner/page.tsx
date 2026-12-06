import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinancialGoalPlannerClient';

export const metadata: Metadata = {
  title: "Financial Goal Planner",
  description: "Plan and track multiple financial goals with personalized timelines, priorities, and recommendations.",
  alternates: {
    canonical: 'https://moneycal.in/tools/financial-goal-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
