import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsEducationLoanClient';

export const metadata: Metadata = {
  title: "What is Education Loan India ? | एजुकेशन लोन क्या है?",
  description: "Complete guide: Types, eligibility, interest rates, repayment - Make your education dreams come true!",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/what-is-education-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
