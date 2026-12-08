import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BalanceTransferClient';

export const metadata: Metadata = {
  title: 'Home Loans: Balance Transfer',
  description: "Home Loans: Balance Transfer — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/balance-transfer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
