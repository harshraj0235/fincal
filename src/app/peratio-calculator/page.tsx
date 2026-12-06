import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PERatioCalculatorClient';

export const metadata: Metadata = {
  title: "P/E Ratio Calculator",
  description: "Price-to-Earnings (P/E) Ratio is a financial metric used to evaluate a company's stock price relative to its earnings per share.",
  alternates: {
    canonical: 'https://moneycal.in/peratio-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
