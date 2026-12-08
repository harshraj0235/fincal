import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SecuredVsUnsecuredClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Secured vs Unsecured',
  description: "Personal Loans: Secured vs Unsecured — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/secured-vs-unsecured/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
