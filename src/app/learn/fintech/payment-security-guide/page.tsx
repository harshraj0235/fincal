import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PaymentSecurityGuideClient';

export const metadata: Metadata = {
  title: "Payment Security: Protect Yourself from Cyber Fraud!",
  description: "Over 15 lakh cyber fraud complaints reported. Most common: Fake calls, UPI scams, OTP theft, phishing emails. Learn to protect yourself NOW!",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/payment-security-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
