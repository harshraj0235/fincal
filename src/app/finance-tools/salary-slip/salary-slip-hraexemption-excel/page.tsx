import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipHRAExemptionExcelClient';

export const metadata: Metadata = {
  title: "Salary Slip with HRA → HRA Exemption Excel",
  description: "Compute monthly HRA exemption and taxable HRA from payslips using Indian tax rules.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/salary-slip-hraexemption-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
