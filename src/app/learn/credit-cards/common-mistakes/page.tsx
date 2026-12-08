import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommonMistakesClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Common Mistakes',
  description: "Credit Cards: Common Mistakes — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/common-mistakes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
