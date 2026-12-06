import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EquityVsDebtSplitRecommenderClient';

export const metadata: Metadata = {
  title: "Equity vs Debt Split Recommender",
  description: "Get personalized equity vs debt allocation recommendations based on your age, risk profile, and financial goals.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/equity-vs-debt-split-recommender/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
