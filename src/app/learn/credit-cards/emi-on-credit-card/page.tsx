import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmiOnCreditCardClient';

export const metadata: Metadata = {
  title: 'Credit Card EMI Kya Hai? No-Cost EMI, GST, Foreclosure Samjhein',
  description: "Credit card EMI kaise kaam karti hai: no-cost vs standard EMI, byaaj par GST, worked example, foreclosure aur CIBIL par asar. Apni EMI nikaalne ke liye free credit card EMI calculator bhi hai.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/emi-on-credit-card/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
