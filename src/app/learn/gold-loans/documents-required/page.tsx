import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DocumentsRequiredClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Documents Required',
  description: "Gold Loans: Documents Required — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/documents-required/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
