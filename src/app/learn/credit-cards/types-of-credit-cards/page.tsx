import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TypesOfCreditCardsClient';

export const metadata: Metadata = {
  title: 'Types of Credit Cards',
  description: "Types of Credit Cards — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/types-of-credit-cards/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
