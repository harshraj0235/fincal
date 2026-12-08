import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsCreditCardClient';

export const metadata: Metadata = {
  title: 'What is Credit Card?',
  description: "What is Credit Card? — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/what-is-credit-card/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
