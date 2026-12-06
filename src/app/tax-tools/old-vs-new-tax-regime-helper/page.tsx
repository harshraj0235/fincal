import React from 'react';
import { Metadata } from 'next';
import OldVsNewTaxRegimeHelper from './OldVsNewTaxRegimeHelper';

export const metadata: Metadata = {
  title: 'Old vs New Tax Regime Calculator FY 2026-27',
  description: 'Find which tax regime saves you more for FY 2026-27: new-regime slabs, ₹12 lakh rebate, ₹75,000 standard deduction vs old-regime deductions like 80C, 80D and HRA.',
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/old-vs-new-tax-regime-helper/'
  }
};

export default function Page() {
  return <OldVsNewTaxRegimeHelper />;
}
