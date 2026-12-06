import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CertificateClient';

export const metadata: Metadata = {
  title: "Credit Card Certificate: What It Really Is",
  description: "Many users search for a “credit card certificate” expecting a formal certificate issued by a bank.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/certificate/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
