import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Application Process',
  description: "Gold Loans: Application Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
