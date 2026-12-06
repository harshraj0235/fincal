import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IncomeTaxBasicsClient';

export const metadata: Metadata = {
  title: "Income Tax Basics: Slabs & Regimes",
  description: "Section 87A rebate: no tax if taxable income is up to ₹12 lakh (₹12.75 lakh salary after the ₹75,000 standard deduction).",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/income-tax-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
