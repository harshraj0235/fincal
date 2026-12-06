import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Form16PartABPdfToExcelClient';

export const metadata: Metadata = {
  title: "Form 16 Part A & B PDF → Excel Tax Sheet",
  description: "Extract TAN, PAN, salary components, Chapter VI-A deductions and tax computation into Excel. Client-side only.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/form16/form16part-abpdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
