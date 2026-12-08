import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DocumentsRequiredClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Documents Required',
  description: "Credit Cards: Documents Required — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/documents-required/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
