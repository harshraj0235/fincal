import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TopUpLoansClient';

export const metadata: Metadata = {
  title: 'Home Loans: Top-Up Loans',
  description: "Home Loans: Top-Up Loans — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/top-up-loans/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
