import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinanceWordleClient';

export const metadata: Metadata = {
  title: 'Finance Wordle',
  description: "Explore Finance Wordle on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/games/finance-wordle/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
