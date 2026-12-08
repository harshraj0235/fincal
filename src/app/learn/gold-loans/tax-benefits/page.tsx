import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxBenefitsClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Tax Benefits',
  description: "Gold Loans: Tax Benefits — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/tax-benefits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
