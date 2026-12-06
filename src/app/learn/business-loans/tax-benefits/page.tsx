import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxBenefitsClient';

export const metadata: Metadata = {
  title: "Business Loan Tax Benefits व्यापारिक ऋण कर लाभ",
  description: "Learn about tax deductions and benefits available on business loans in India. Understand Section 37(1), depreciation benefits, and how to maximize your…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/tax-benefits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
