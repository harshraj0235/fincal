import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DocumentsRequiredClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Documents Required',
  description: "Personal Loans: Documents Required — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/documents-required/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
