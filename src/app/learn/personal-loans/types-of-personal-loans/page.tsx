import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TypesOfPersonalLoansClient';

export const metadata: Metadata = {
  title: 'Types of Personal Loans',
  description: "Types of Personal Loans — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/types-of-personal-loans/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
