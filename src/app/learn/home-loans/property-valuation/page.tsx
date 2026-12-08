import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PropertyValuationClient';

export const metadata: Metadata = {
  title: 'Home Loans: Property Valuation',
  description: "Home Loans: Property Valuation — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/property-valuation/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
