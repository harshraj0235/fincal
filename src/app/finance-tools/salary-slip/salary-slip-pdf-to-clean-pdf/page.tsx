import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipPdfToCleanPdfClient';

export const metadata: Metadata = {
  title: "Editable Fields",
  description: "Create a polished, standardized payslip PDF from structured fields. It is designed for Indian formats, mobile-first, and completely browser-side.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/salary-slip-pdf-to-clean-pdf/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
