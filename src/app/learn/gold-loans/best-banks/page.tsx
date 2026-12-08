import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BestBanksClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Best Banks',
  description: "Gold Loans: Best Banks — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/best-banks/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
