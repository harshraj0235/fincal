import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FixedVsFloatingClient';

export const metadata: Metadata = {
  title: 'Home Loans: Fixed vs Floating',
  description: "Home Loans: Fixed vs Floating — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/fixed-vs-floating/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
