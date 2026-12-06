import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HDFCSBIAxisStatementPdfToExcelClient';

export const metadata: Metadata = {
  title: "HDFC / SBI / Axis Statement PDF → Excel",
  description: "Template‑aware parsing for common Indian bank statements, exported to Excel with clean columns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/hdfcsbiaxis-statement-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
