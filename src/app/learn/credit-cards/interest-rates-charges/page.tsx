import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesChargesClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Interest Rates & Charges',
  description: "Credit Cards: Interest Rates & Charges — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/interest-rates-charges/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
