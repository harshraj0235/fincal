import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TermsOfServiceClient';

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Welcome to MoneyCal (\"Website,\" \"Platform,\" \"Service,\" \"we,\" \"our,\" or \"us\"). By accessing or using moneycal.in, you agree to be bound by these Terms of…",
  alternates: {
    canonical: 'https://moneycal.in/terms-of-service/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
