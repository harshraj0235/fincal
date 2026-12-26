import React from 'react';
import { Metadata } from 'next';
import CalculatorsHubClient from './CalculatorsHubClient';

export const metadata: Metadata = {
  title: 'Finance Calculators — EMI, SIP, Tax, Salary, PPF | MoneyCal',
  description: 'EMI kitni hogi, SIP se kitna banega, income tax kitna lagega — 160+ free finance calculators ek hi jagah. Search karein, turant hisaab payein. Login nahi chahiye.',
  keywords: 'emi calculator, sip calculator, income tax calculator, salary calculator, ppf calculator, fd calculator, gst calculator, home loan calculator, nps calculator, finance calculator india',
  alternates: {
    canonical: 'https://moneycal.in/calculators/'
  },
  openGraph: {
    title: 'Finance Calculators — EMI, SIP, Tax, Salary, PPF | MoneyCal',
    description: '160+ free finance calculators ek hi jagah. Search karein, turant hisaab payein.',
    url: 'https://moneycal.in/calculators/',
    siteName: 'MoneyCal',
    locale: 'hi_IN',
    type: 'website',
  }
};

export default function CalculatorsHubPage() {
  return <CalculatorsHubClient />;
}
