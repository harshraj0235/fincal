import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmiOnCreditCardClient';

export const metadata: Metadata = {
  title: 'EMI on Credit Card: How It Works, Paying It and Closing It Early',
  description: "How credit card EMI works in India: no-cost vs standard EMI, a worked example, whether you can pay a loan EMI with a card, how to pay or foreclose a card EMI, and the effect on CIBIL.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/emi-on-credit-card/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
