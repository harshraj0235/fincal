import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankChargesClient';

export const metadata: Metadata = {
  title: 'Bank Charges',
  description: "Explore Bank Charges on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/bank-charges/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
