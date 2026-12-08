import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneyHabitsClient';

export const metadata: Metadata = {
  title: 'Money Habits',
  description: "Explore Money Habits on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/money-habits/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
