import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ComprehensiveFinanceHubClient';

export const metadata: Metadata = {
  title: "India's Complete Finance Platform | MoneyCal",
  description: "Everything you need for financial success - from personal finance to investment strategies, loan planning to tax optimization.",
  alternates: {
    canonical: 'https://moneycal.in/comprehensive-finance-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
