import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IncomeTaxCalculatorClient';

export const metadata: Metadata = {
  title: 'Income Tax Calculator FY 2026-27: Old vs New Regime',
  description: 'Calculate income tax for FY 2026-27 (AY 2027-28) under the old and new regimes: ₹12 lakh rebate, ₹75,000 standard deduction, surcharge and cess, with the slab tables.',
  alternates: {
    canonical: 'https://moneycal.in/tools/income-tax-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
