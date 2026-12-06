import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LiquidFundCalculatorClient';

export const metadata: Metadata = {
  title: "Liquid Fund Calculator",
  description: "Stop losing money to inflation in a savings account. Calculate your extra earnings by parking idle cash in a Liquid Mutual Fund.",
  alternates: {
    canonical: 'https://moneycal.in/tools/liquid-fund-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
