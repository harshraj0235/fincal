import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TurnoverCalculatorITRClient';

export const metadata: Metadata = {
  title: "Turnover Calculator for ITR Form Filling",
  description: "Calculate your total turnover and determine the correct ITR form for filing",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/turnover-calculator-itr/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
