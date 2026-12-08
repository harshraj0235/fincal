import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CibilImpactClient';

export const metadata: Metadata = {
  title: 'Credit Cards: CIBIL Impact',
  description: "Credit Cards: CIBIL Impact — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/cibil-impact/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
