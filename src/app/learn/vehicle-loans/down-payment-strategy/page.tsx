import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DownPaymentStrategyClient';

export const metadata: Metadata = {
  title: "Car Loan Down Payment Strategy | डाउन पेमेंट रणनीति",
  description: "Down payment is the upfront amount you pay from your own pocket when buying a car. The remaining amount is financed by the bank as a loan.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/down-payment-strategy/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
