import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewVsUsedCarLoanClient';

export const metadata: Metadata = {
  title: "New Car vs Used Car Loan | नई बनाम पुरानी कार लोन",
  description: "Complete comparison: interest rates, EMI, down payment, loan amount, documents",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/new-vs-used-car-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
