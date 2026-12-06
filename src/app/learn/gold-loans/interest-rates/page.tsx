import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesClient';

export const metadata: Metadata = {
  title: "Gold Loan Interest Rates स्वर्ण ऋण ब्याज दरें",
  description: "Compare gold loan interest rates from top banks and NBFCs. Find the lowest rates and calculate your monthly EMI instantly!",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/interest-rates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
