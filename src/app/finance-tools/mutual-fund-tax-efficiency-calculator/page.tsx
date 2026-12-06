import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundTaxEfficiencyCalculatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Tax Efficiency Calculator",
  description: "Calculate the tax efficiency of mutual funds and understand how taxes impact your investment returns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-tax-efficiency-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
