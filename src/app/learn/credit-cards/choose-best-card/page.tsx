import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ChooseBestCardClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Choose Best Card',
  description: "Credit Cards: Choose Best Card — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/choose-best-card/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
