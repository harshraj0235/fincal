import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LumpsumVsSIPAnalyzerClient';

export const metadata: Metadata = {
  title: "Lumpsum vs SIP Analyzer",
  description: "Compare lumpsum vs SIP investment strategies with detailed analysis. Understand which approach works better for your financial goals.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/lumpsum-vs-sipanalyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
