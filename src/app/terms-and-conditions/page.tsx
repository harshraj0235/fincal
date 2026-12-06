import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TermsAndConditionsClient';

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "These Terms and Conditions (\"Terms\") govern your use of the MoneyCal India website and all content, services, and products available at or through the…",
  alternates: {
    canonical: 'https://moneycal.in/terms-and-conditions/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
