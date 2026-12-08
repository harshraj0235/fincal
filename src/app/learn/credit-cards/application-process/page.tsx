import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Application Process',
  description: "Credit Cards: Application Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
