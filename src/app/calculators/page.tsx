import React from 'react';
import { Metadata } from 'next';
import CalculatorsHubClient from './CalculatorsHubClient';
import { CALCULATOR_COUNT_LABEL } from '@/lib/siteFacts';

// Title ≤60 chars with the layout's " | MoneyCal.in" suffix; description ≤160.
const TITLE = 'Free Finance Calculators 2027 — EMI, SIP, Tax';
const DESCRIPTION = `EMI, SIP, income tax, salary — ${CALCULATOR_COUNT_LABEL} free finance calculators 2027 ek hi jagah. Search karein, turant hisaab payein, bina login.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: 'emi calculator, credit card emi calculator, car loan emi calculator, sip calculator, income tax calculator, salary calculator, ppf calculator, fd calculator, gst calculator, home loan calculator, gold etf calculator, finance calculator india 2027',
  alternates: {
    canonical: 'https://moneycal.in/calculators/'
  },
  openGraph: {
    title: TITLE,
    description: `${CALCULATOR_COUNT_LABEL} free finance calculators ek hi jagah. Search karein, turant hisaab payein.`,
    url: 'https://moneycal.in/calculators/',
    siteName: 'MoneyCal',
    locale: 'hi_IN',
    type: 'website',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal finance calculators' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free Finance Calculators 2027 | MoneyCal', description: `${CALCULATOR_COUNT_LABEL} free finance calculators, bina login.`, images: ['https://moneycal.in/opengraph-image'] },
};

const POPULAR: [string, string][] = [
  ['EMI Calculator', 'emi-calculator'],
  ['SIP Calculator', 'sip-calculator'],
  ['Income Tax Calculator', 'income-tax-calculator'],
  ['Salary Calculator', 'salary-calculator'],
  ['PPF Calculator', 'ppf-calculator'],
  ['FD Calculator', 'fd-calculator'],
  ['Home Loan Calculator', 'home-loan-calculator'],
  ['GST Calculator', 'gst-calculator'],
];

const HUB_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      name: TITLE,
      description: DESCRIPTION,
      url: 'https://moneycal.in/calculators/',
      inLanguage: 'hi-IN',
      isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: POPULAR.map(([name, id], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          url: `https://moneycal.in/calculators/${id}/`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
        { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://moneycal.in/calculators/' },
      ],
    },
  ],
};

export default function CalculatorsHubPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB_SCHEMA) }} />
      <CalculatorsHubClient />
    </>
  );
}
