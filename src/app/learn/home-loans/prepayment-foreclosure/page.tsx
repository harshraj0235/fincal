import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrepaymentForeclosureClient';

export const metadata: Metadata = {
  title: 'Home Loans: Prepayment & Foreclosure',
  description: "Home Loans: Prepayment & Foreclosure — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/prepayment-foreclosure/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
