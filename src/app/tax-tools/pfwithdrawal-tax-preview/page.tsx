import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PFWithdrawalTaxPreviewClient';

export const metadata: Metadata = {
  title: "PF Withdrawal Tax Preview",
  description: "Calculate tax implications and TDS rates for your Provident Fund withdrawals. Plan your PF exit strategy with our comprehensive tax preview tool.",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/pfwithdrawal-tax-preview/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
