import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PreApprovalClient';

export const metadata: Metadata = {
  title: 'Home Loans: Pre-Approval',
  description: "Home Loans: Pre-Approval — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/pre-approval/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
