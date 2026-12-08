import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsPersonalLoanClient';

export const metadata: Metadata = {
  title: 'What is a Personal Loan?',
  description: "What is a Personal Loan? — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/what-is-personal-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
