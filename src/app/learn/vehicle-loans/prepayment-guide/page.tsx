import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrepaymentGuideClient';

export const metadata: Metadata = {
  title: "Car Loan Prepayment Guide | प्रीपेमेंट गाइड",
  description: "Prepayment means paying extra amount towards your loan (over and above monthly EMI) to reduce principal and close loan faster.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/prepayment-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
