import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SweepInAccountsClient';

export const metadata: Metadata = {
  title: 'Sweep In Accounts',
  description: "Explore Sweep In Accounts on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/sweep-in-accounts/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
