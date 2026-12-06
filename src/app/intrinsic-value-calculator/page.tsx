import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IntrinsicValueCalculatorClient';

export const metadata: Metadata = {
  title: "Intrinsic Value Calculator",
  description: "Intrinsic Value is the true value of a stock based on its fundamentals, independent of market price.",
  alternates: {
    canonical: 'https://moneycal.in/intrinsic-value-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
