import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommonMistakesClient';

export const metadata: Metadata = {
  title: 'Home Loans: Common Mistakes',
  description: "Home Loans: Common Mistakes — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/common-mistakes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
