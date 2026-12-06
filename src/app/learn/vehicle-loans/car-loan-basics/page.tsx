import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CarLoanBasicsClient';

export const metadata: Metadata = {
  title: "Car Loan Basics India | कार लोन की पूरी जानकारी",
  description: "Complete guide to car loans: eligibility, interest rates, EMI calculation, documents, and approval process",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/car-loan-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
