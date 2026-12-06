import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalMonthlyListClient';

export const metadata: Metadata = {
  title: "Festival Monthly List Generator",
  description: "Complete Month-by-Month Indian Festival Calendar | Plan Your Year with 100+ Festivals",
  alternates: {
    canonical: 'https://moneycal.in/festival/festival-monthly-list/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
