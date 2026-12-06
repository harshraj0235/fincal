import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FDVsMutualFundReturnToolClient';

export const metadata: Metadata = {
  title: "FD vs Mutual Fund Return Tool",
  description: "Compare FD vs Mutual Fund returns with tax implications. Understand which investment option works better for your financial goals.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/fdvs-mutual-fund-return-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
