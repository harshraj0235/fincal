import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ICICIKotakCreditCardPdfToExcelClient';

export const metadata: Metadata = {
  title: "ICICI / Kotak Credit Card PDF → Excel Converter",
  description: "Extract credit card transactions (purchases, payments, fees, refunds) to Excel. Client‑side only, no uploads.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/icicikotak-credit-card-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
