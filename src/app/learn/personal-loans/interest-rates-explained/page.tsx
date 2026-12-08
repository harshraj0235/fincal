import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesExplainedClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Interest Rates Explained',
  description: "Personal Loans: Interest Rates Explained — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/interest-rates-explained/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
