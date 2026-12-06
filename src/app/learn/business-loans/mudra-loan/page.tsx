import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MudraLoanClient';

export const metadata: Metadata = {
  title: "Mudra Loan Scheme (PMMY) | मुद्रा लोन योजना",
  description: "Pradhan Mantri MUDRA Yojana - Up to ₹10 lakh without collateral | Government scheme for micro businesses",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/mudra-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
