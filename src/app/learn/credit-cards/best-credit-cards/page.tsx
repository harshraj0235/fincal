import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BestCreditCardsClient';

export const metadata: Metadata = {
  title: 'Best Credit Cards',
  description: "Best Credit Cards — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/best-credit-cards/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
