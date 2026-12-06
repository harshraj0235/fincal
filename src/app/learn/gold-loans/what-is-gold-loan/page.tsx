import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsGoldLoanClient';

export const metadata: Metadata = {
  title: "What is Gold Loan? स्वर्ण ऋण क्या है?",
  description: "Learn everything about gold loans - the fastest and easiest way to get instant cash by pledging your gold jewelry.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/what-is-gold-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
