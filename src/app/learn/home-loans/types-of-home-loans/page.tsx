import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TypesOfHomeLoansClient';

export const metadata: Metadata = {
  title: 'Types of Home Loans',
  description: "Types of Home Loans — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/types-of-home-loans/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
