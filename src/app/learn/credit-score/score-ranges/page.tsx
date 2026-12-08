import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ScoreRangesClient';

export const metadata: Metadata = {
  title: 'Credit Score: Score Ranges',
  description: "Credit Score: Score Ranges — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/score-ranges/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
