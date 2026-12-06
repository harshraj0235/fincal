import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundGoalPlannerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Goal Planner",
  description: "Plan your mutual fund investments to achieve your financial goals with precision.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-goal-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
