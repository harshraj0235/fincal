import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BalanceTransferClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Balance Transfer',
  description: "Credit Cards: Balance Transfer — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/balance-transfer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
