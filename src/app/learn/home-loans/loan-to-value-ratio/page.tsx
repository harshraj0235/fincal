import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanToValueRatioClient';

export const metadata: Metadata = {
  title: 'Home Loans: LTV Ratio',
  description: "Home Loans: LTV Ratio — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/loan-to-value-ratio/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
