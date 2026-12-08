import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CheckScoreFreeClient';

export const metadata: Metadata = {
  title: 'Credit Score: Check Score Free',
  description: "Credit Score: Check Score Free — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/check-score-free/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
