import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CryptoSectionClient';

export const metadata: Metadata = {
  title: "Crypto in India",
  description: "Latest news, guides, and tools for Indian crypto investors. Stay ahead in the world of digital assets!",
  alternates: {
    canonical: 'https://moneycal.in/crypto-section/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
