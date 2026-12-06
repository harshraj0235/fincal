import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InsuranceCalculatorClient';

export const metadata: Metadata = {
  title: "Insurance Calculator",
  description: "Calculate your insurance needs and get personalized recommendations for life, health, motor, and home insurance coverage to protect your financial future.",
  alternates: {
    canonical: 'https://moneycal.in/tools/insurance-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
