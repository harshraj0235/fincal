import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AccountsReceivableTrackerClient';

export const metadata: Metadata = {
  title: 'Accounts Receivable Tracker',
  description: "Explore Accounts Receivable Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/accounts-receivable-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
