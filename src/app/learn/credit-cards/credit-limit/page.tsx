import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CreditLimitClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Credit Limit',
  description: "Credit Cards: Credit Limit — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/credit-limit/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
