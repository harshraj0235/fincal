import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsCreditScoreClient';

export const metadata: Metadata = {
  title: 'What is Credit Score?',
  description: "What is Credit Score? — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/what-is-credit-score/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
