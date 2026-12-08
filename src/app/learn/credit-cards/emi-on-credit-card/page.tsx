import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmiOnCreditCardClient';

export const metadata: Metadata = {
  title: 'EMI on Credit Card',
  description: "EMI on Credit Card — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/emi-on-credit-card/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
