import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ProcessingFeesClient';

export const metadata: Metadata = {
  title: "Personal Loan Processing Fees in India",
  description: "Complete guide to understanding processing fees, hidden charges, and how to minimize your loan costs",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/processing-fees/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
