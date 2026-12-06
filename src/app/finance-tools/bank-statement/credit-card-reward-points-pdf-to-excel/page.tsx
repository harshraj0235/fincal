import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CreditCardRewardPointsPdfToExcelClient';

export const metadata: Metadata = {
  title: "Credit Card Reward Points PDF → Excel Tracker",
  description: "credit card reward points pdf to excel converter; monthly tracker; client‑side india.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/credit-card-reward-points-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
