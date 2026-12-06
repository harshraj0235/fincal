import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FixedDepositsGuideClient';

export const metadata: Metadata = {
  title: "Fixed Deposits (FD) Complete Guide",
  description: "Fixed Deposit (FD) is a safe investment where you deposit money in a bank for a fixed period (7 days to 10 years) at a guaranteed interest rate (6.5-8%).",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/fixed-deposits-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
