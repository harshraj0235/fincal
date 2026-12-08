import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HowCalculatedClient';

export const metadata: Metadata = {
  title: 'Credit Score: How Calculated',
  description: "Credit Score: How Calculated — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/how-calculated/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
