import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DebtConsolidationClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Debt Consolidation',
  description: "Personal Loans: Debt Consolidation — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/debt-consolidation/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
