import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BudgetChallengeClient';

export const metadata: Metadata = {
  title: 'Budget Challenge',
  description: "Explore Budget Challenge on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/games/budget-challenge/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
