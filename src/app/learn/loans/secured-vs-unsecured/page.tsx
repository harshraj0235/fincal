import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SecuredVsUnsecuredClient';

export const metadata: Metadata = {
  title: "Secured vs Unsecured Loans",
  description: "The most important difference between loans is whether they are secured or unsecured. This single factor affects your interest rate, loan amount, approval…",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/secured-vs-unsecured/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
