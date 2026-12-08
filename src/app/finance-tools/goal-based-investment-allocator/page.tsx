import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GoalBasedInvestmentAllocatorClient';

export const metadata: Metadata = {
  title: 'Goal Based Investment Allocator',
  description: "Explore Goal Based Investment Allocator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/goal-based-investment-allocator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
