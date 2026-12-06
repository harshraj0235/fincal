import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ULIPCalculatorClient';

export const metadata: Metadata = {
  title: "ULIP Return Calculator",
  description: "Estimate returns on Unit-Linked Insurance Plans based on investment amount, risk profile, and expected market performance.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/ulipcalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
