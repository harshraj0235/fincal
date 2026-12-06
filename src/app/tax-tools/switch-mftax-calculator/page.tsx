import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SwitchMFTaxCalculatorClient';

export const metadata: Metadata = {
  title: "Switch MF Tax Calculator",
  description: "Calculate tax implications when switching between mutual funds including exit load and capital gains",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/switch-mftax-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
