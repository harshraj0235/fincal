import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankingKnowledgeClient';

export const metadata: Metadata = {
  title: "Banking Knowledge Center",
  description: "Your comprehensive guide to understanding banking services, products, and practices in India",
  alternates: {
    canonical: 'https://moneycal.in/banking-knowledge/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
