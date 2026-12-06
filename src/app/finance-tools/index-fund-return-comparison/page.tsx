import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IndexFundReturnComparisonClient';

export const metadata: Metadata = {
  title: "Index Fund Return Comparison",
  description: "Compare index fund returns and performance. Analyze expense ratios, tracking errors, and risk metrics to choose the best index fund.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/index-fund-return-comparison/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
