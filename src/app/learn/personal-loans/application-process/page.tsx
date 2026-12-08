import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Application Process',
  description: "Personal Loans: Application Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
