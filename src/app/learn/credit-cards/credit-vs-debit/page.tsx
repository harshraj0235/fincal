import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CreditVsDebitClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Credit vs Debit',
  description: "Credit Cards: Credit vs Debit — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/credit-vs-debit/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
