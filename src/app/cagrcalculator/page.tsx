import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CAGRCalculatorClient';

export const metadata: Metadata = {
  title: "CAGR Calculator",
  description: "Compound Annual Growth Rate (CAGR) is a financial metric that measures the mean annual growth rate of an investment over a specified time period longer…",
  alternates: {
    canonical: 'https://moneycal.in/cagrcalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
