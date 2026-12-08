import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CoApplicantBenefitsClient';

export const metadata: Metadata = {
  title: 'Home Loans: Co-Applicant Benefits',
  description: "Home Loans: Co-Applicant Benefits — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/co-applicant-benefits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
