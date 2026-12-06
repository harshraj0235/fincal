import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BonusSalarySlipBreakdownClient';

export const metadata: Metadata = {
  title: "Salary Slip Bonus → Excel Breakdown",
  description: "Upload a salary slip PDF to auto-detect bonus, allowances, deductions, and export a structured Excel.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/bonus-salary-slip-breakdown/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
