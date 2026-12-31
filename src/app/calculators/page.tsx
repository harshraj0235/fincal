import React from 'react';
import { Metadata } from 'next';
import CalculatorsHubClient from './CalculatorsHubClient';

export const metadata: Metadata = {
  title: '200+ Free Finance Calculators 2027 — EMI, SIP, Tax, Salary',
  description: 'EMI kitni hogi, SIP se kitna banega, income tax kitna lagega — 200+ free finance calculators 2027, ek hi jagah. Search karein, turant hisaab payein. Login nahi chahiye.',
  keywords: 'emi calculator, credit card emi calculator, car loan emi calculator, sip calculator, income tax calculator, salary calculator, ppf calculator, fd calculator, gst calculator, home loan calculator, gold etf calculator, finance calculator india 2027',
  alternates: {
    canonical: 'https://moneycal.in/calculators/'
  },
  openGraph: {
    title: '200+ Free Finance Calculators 2027 — EMI, SIP, Tax, Salary',
    description: '200+ free finance calculators ek hi jagah. Search karein, turant hisaab payein.',
    url: 'https://moneycal.in/calculators/',
    siteName: 'MoneyCal',
    locale: 'hi_IN',
    type: 'website',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal finance calculators' }],
  },
  twitter: { card: 'summary_large_image', title: '200+ Free Finance Calculators 2027 | MoneyCal', description: '200+ free finance calculators, bina login.', images: ['https://moneycal.in/opengraph-image'] },
};

export default function CalculatorsHubPage() {
  return <CalculatorsHubClient />;
}
