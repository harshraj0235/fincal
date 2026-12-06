import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrepaymentGuideClient';

export const metadata: Metadata = {
  title: "Business Loan Prepayment Guide व्यापारिक ऋण पूर्व भुगतान गाइड",
  description: "Learn everything about business loan prepayment, foreclosure, charges, and strategies to save on interest. Use our Calculator to estimate your savings.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/prepayment-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
