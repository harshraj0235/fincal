import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommonMistakesClient';

export const metadata: Metadata = {
  title: 'Credit Score: Common Mistakes',
  description: "Credit Score: Common Mistakes — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/common-mistakes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
