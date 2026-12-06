import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CollateralVsNonCollateralClient';

export const metadata: Metadata = {
  title: "Collateral vs Non-Collateral Education Loan | कोलैटरल बनाम नॉन-कोलैटरल",
  description: "Complete guide: When collateral needed, acceptable securities, non-collateral options",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/collateral-vs-non-collateral/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
