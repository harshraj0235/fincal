import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EligibilityDocumentsClient';

export const metadata: Metadata = {
  title: "Education Loan Eligibility & Documents | पात्रता और दस्तावेज",
  description: "Co-applicant (सह-आवेदक) is MANDATORY for education loans. Usually parent/guardian who will be legally responsible for loan repayment.",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/eligibility-documents/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
