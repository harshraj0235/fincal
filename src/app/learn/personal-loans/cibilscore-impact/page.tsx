import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CIBILScoreImpactClient';

export const metadata: Metadata = {
  title: 'Personal Loans: CIBIL Score Impact',
  description: "Personal Loans: CIBIL Score Impact — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/cibilscore-impact/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
