import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmailSignatureGeneratorClient';

export const metadata: Metadata = {
  title: 'Email Signature Generator',
  description: "Explore Email Signature Generator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/email-signature-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
