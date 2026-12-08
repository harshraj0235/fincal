import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MinimumVsFullPaymentClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Minimum vs Full Payment',
  description: "Credit Cards: Minimum vs Full Payment — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/minimum-vs-full-payment/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
