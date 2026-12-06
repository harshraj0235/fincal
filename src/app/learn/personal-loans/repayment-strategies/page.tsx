import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RepaymentStrategiesClient';

export const metadata: Metadata = {
  title: "Personal Loan Repayment Strategies",
  description: "Smart strategies to optimize your personal loan repayment, save money, and improve your credit score",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/repayment-strategies/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
