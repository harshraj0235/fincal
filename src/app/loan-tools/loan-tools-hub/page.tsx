import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanToolsHubClient';

export const metadata: Metadata = {
  title: "Loan Tools Hub",
  description: "Comprehensive suite of market-sensitive, trend-aware loan calculators and tools. Make informed decisions with our professional-grade financial analysis…",
  alternates: {
    canonical: 'https://moneycal.in/loan-tools/loan-tools-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
