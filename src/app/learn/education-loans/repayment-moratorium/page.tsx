import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RepaymentMoratoriumClient';

export const metadata: Metadata = {
  title: "Education Loan Repayment & Moratorium Period | रीपेमेंट और मोहलत अवधि",
  description: "When to start paying EMI? Complete guide to moratorium, repayment strategies, and smart planning",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/repayment-moratorium/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
