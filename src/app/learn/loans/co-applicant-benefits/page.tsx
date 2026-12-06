import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CoApplicantBenefitsClient';

export const metadata: Metadata = {
  title: "Co-Applicant in Loans: Benefits & Risks",
  description: "A co-applicant (co-borrower) is someone who applies for the loan with you - usually spouse, parent, or sibling. Both are equally responsible for repayment.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/co-applicant-benefits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
