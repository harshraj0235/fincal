import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DigitalWalletsGuideClient';

export const metadata: Metadata = {
  title: "Digital Wallets Guide",
  description: "Wallet: Pre-loaded money in app (like cash in physical wallet). Must add money first, then spend. UPI: Direct bank account link, real-time debit.",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/digital-wallets-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
