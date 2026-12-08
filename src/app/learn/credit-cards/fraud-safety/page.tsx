import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FraudSafetyClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Fraud & Safety',
  description: "Credit Cards: Fraud & Safety — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/fraud-safety/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
