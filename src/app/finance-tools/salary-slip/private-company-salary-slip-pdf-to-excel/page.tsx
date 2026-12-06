import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrivateCompanySalarySlipPdfToExcelClient';

export const metadata: Metadata = {
  title: "Private Company Salary Slip → Excel/CSV",
  description: "Convert private-sector payslips into clean spreadsheets. Detects Basic, HRA, Special Allowance, Variable/Bonus, PF/ESI/PT/TDS, and Net Pay.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/private-company-salary-slip-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
