import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommonLoanTermsClient';

export const metadata: Metadata = {
  title: "Common Loan Terms Explained for Beginners",
  description: "Understanding banking terminology helps you read loan agreements, compare offers, and make informed decisions.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/common-loan-terms/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
