import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestmentGoalPlannerClient';

export const metadata: Metadata = {
  title: 'Investment Goal Planner',
  description: "Explore Investment Goal Planner on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/investment-goal-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
