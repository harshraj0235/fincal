import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ClosureProcessClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Closure Process',
  description: "Credit Cards: Closure Process — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/closure-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
