import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RetirementCalculatorClient';

export const metadata: Metadata = {
  title: "Retirement Calculator",
  description: "Plan your retirement corpus and secure your financial future. Calculate how much you need to save monthly to achieve your retirement goals with…",
  alternates: {
    canonical: 'https://moneycal.in/tools/retirement-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
