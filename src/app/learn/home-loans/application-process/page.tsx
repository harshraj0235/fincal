import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: 'Home Loans: Application Process',
  description: "Home Loans: Application Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
