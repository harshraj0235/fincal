import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SimpleVsCompoundInterestClient';

export const metadata: Metadata = {
  title: "Simple Interest vs Compound Interest",
  description: "Interest (ब्याज) is the cost of borrowing money or the reward for lending it. Understanding the difference between simple and compound interest can save…",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/simple-vs-compound-interest/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
