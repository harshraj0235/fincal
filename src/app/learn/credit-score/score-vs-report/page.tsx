import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ScoreVsReportClient';

export const metadata: Metadata = {
  title: 'Credit Score: Score vs Report',
  description: "Credit Score: Score vs Report — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/score-vs-report/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
