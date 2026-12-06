import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrepaymentOptionsClient';

export const metadata: Metadata = {
  title: "Personal Loan Prepayment Options",
  description: "Master prepayment strategies to save thousands in interest and achieve debt freedom faster",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/prepayment-options/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
