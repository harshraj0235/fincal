import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EligibilityCriteriaClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Eligibility Criteria',
  description: "Credit Cards: Eligibility Criteria — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/eligibility-criteria/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
