import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesExplainedClient';

export const metadata: Metadata = {
  title: 'Home Loans: Interest Rates',
  description: "Home Loans: Interest Rates — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/interest-rates-explained/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
