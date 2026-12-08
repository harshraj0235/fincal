import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CIBILScoreImpactClient';

export const metadata: Metadata = {
  title: 'Home Loans: CIBIL Score',
  description: "Home Loans: CIBIL Score — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/cibilscore-impact/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
