import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanEMICalculatorClient';

export const metadata: Metadata = {
  title: "Loan EMI Calculator",
  description: "Calculate your loan EMI, total interest, and amortization schedule. Compare different scenarios and analyze prepayment benefits for better loan planning.",
  alternates: {
    canonical: 'https://moneycal.in/tools/loan-emicalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
