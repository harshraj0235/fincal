import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsHomeLoanClient';

export const metadata: Metadata = {
  title: 'What is a Home Loan?',
  description: "What is a Home Loan? — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/what-is-home-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
