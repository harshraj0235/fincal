import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DisputeErrorsClient';

export const metadata: Metadata = {
  title: 'Credit Score: Dispute Errors',
  description: "Credit Score: Dispute Errors — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/dispute-errors/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
