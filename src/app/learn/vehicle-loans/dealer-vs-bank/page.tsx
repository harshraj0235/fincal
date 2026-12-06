import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DealerVsBankClient';

export const metadata: Metadata = {
  title: "Dealer Finance vs Bank Loan | डीलर बनाम बैंक लोन",
  description: "Choose Bank Loan for most cases. Even though dealer finance is faster, you will save ₹30,000-80,000 over 5 years with lower bank rates.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/dealer-vs-bank/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
