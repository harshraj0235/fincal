import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: "Business Loan Application Process व्यापारिक ऋण आवेदन प्रक्रिया",
  description: "Complete step-by-step guide to apply for business loan. Learn the entire process from pre-application research to loan disbursement.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
