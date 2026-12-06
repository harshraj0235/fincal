import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DisclaimerClient';

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Please read this disclaimer carefully before using our financial calculators and content. By using our website, you acknowledge that you have read…",
  alternates: {
    canonical: 'https://moneycal.in/disclaimer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
