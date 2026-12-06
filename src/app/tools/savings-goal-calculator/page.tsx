import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SavingsGoalCalculatorClient';

export const metadata: Metadata = {
  title: "Savings Goal Calculator India",
  description: "Calculate how much you need to save monthly to reach your financial goals. Plan for major expenses like house purchase, education, retirement, and more.",
  alternates: {
    canonical: 'https://moneycal.in/tools/savings-goal-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
