import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RewardsCashbackClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Rewards & Cashback',
  description: "Credit Cards: Rewards & Cashback — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/rewards-cashback/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
