import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ImproveScoreClient';

export const metadata: Metadata = {
  title: 'Credit Score: Improve Score in 6 Months',
  description: "Credit Score: Improve Score in 6 Months — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/improve-score/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
