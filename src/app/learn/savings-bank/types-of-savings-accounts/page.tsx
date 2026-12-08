import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TypesOfSavingsAccountsClient';

export const metadata: Metadata = {
  title: 'Types Of Savings Accounts',
  description: "Explore Types Of Savings Accounts on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/types-of-savings-accounts/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
