import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ValuationProcessClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Valuation Process',
  description: "Gold Loans: Valuation Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/valuation-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
