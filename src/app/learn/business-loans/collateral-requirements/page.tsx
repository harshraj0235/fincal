import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CollateralRequirementsClient';

export const metadata: Metadata = {
  title: "Business Loan Collateral Requirements व्यापारिक ऋण जमानत आवश्यकताएं",
  description: "Understand collateral requirements for business loans in India. Learn about secured vs unsecured loans, types of collateral, and how to optimize your loan…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/collateral-requirements/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
