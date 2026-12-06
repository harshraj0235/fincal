import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LifeInsuranceCalculatorClient';

export const metadata: Metadata = {
  title: "Life Insurance Needs Calculator",
  description: "Calculate the right amount of life insurance coverage using the Human Life Value (HLV) method.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/life-insurance-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
