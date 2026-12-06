import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PrivacyPolicyClient';

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "At MoneyCal (\"we,\" \"our,\" or \"us\"), we are committed to protecting your privacy and ensuring the security of your personal information.",
  alternates: {
    canonical: 'https://moneycal.in/privacy-policy/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
