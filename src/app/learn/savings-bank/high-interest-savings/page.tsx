import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HighInterestSavingsClient';

export const metadata: Metadata = {
  title: "High-Interest Savings Accounts",
  description: "Traditional banks (HDFC, ICICI, SBI) give only 2.7-3.5% interest on savings accounts. Why so low? Because:",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/high-interest-savings/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
