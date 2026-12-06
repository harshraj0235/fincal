import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './OldBankPassbookPdfToExcelClient';

export const metadata: Metadata = {
  title: "Old Bank Passbook PDF → Excel",
  description: "Normalize older passbook layouts into a clean Excel. Private, fast, mobile‑friendly.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/old-bank-passbook-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
