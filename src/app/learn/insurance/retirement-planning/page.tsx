import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RetirementPlanningClient';

export const metadata: Metadata = {
  title: "Retirement Planning",
  description: "The 4% rule is the most popular retirement withdrawal strategy. It states: Withdraw 4% of your corpus in the first year, then adjust for inflation every…",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/retirement-planning/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
