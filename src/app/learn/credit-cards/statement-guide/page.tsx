import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StatementGuideClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Statement Reading Guide',
  description: "Credit Cards: Statement Reading Guide — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/statement-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
