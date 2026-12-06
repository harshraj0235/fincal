import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MSMELoanGuideClient';

export const metadata: Metadata = {
  title: "MSME Loan Complete Guide India | एमएसएमई लोन गाइड",
  description: "Micro, Small & Medium Enterprise loans - Up to ₹50 Cr funding | Government schemes, subsidies, benefits",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/msmeloan-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
