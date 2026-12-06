import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneyMindsetPsychologyClient';

export const metadata: Metadata = {
  title: "Money Mindset: Scarcity vs Abundance!",
  description: "Your mindset attracts your reality. Change your thoughts, change your wealth!",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/money-mindset-psychology/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
