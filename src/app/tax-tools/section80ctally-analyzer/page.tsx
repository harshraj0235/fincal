import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Section80CTallyAnalyzerClient';

export const metadata: Metadata = {
  title: "Section 80C Tally Analyzer",
  description: "Track and optimize your Section 80C investments for maximum tax savings",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/section80ctally-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
