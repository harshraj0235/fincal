import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TypesOfLoansClient';

export const metadata: Metadata = {
  title: "Types of Loans in India",
  description: "India offers a wide variety of loans for every financial need — from buying a home to funding education, starting a business, or covering emergencies.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/types-of-loans/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
