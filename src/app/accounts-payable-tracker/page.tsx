import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AccountsPayableTrackerClient';

export const metadata: Metadata = {
  title: 'Accounts Payable Tracker',
  description: "Explore Accounts Payable Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/accounts-payable-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
