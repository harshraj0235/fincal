import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RepaymentOptionsClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Repayment Options',
  description: "Gold Loans: Repayment Options — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/repayment-options/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
