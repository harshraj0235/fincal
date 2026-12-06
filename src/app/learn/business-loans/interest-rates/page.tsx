import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesClient';

export const metadata: Metadata = {
  title: "Business Loan Interest Rates व्यापारिक ऋण ब्याज दरें",
  description: "Compare business loan interest rates from top banks and NBFCs in India. Get the latest rates for MSME loans, startup loans, and working capital loans.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/interest-rates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
