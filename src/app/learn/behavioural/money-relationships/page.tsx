import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneyRelationshipsClient';

export const metadata: Metadata = {
  title: "Money & Relationships: Financial Harmony!",
  description: "You've completed the ENTIRE MoneyCal Learn Platform - 67 comprehensive lessons across 10 categories! You're now a financial expert!",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/money-relationships/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
