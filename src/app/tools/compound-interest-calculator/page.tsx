import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CompoundInterestCalculatorClient';

export const metadata: Metadata = {
  title: "Compound Interest Calculator",
  description: "Forecast your wealth using the exact mathematical formula for exponential growth. See how different compounding frequencies (Daily, Monthly, Annual)…",
  alternates: {
    canonical: 'https://moneycal.in/tools/compound-interest-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
