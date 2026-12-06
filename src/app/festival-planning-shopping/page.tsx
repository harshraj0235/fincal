import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalPlanningShoppingClient';

export const metadata: Metadata = {
  title: "Festival Planning & Shopping Tools",
  description: "Smart tools for festival shopping! Find Diwali gift ideas, Holi decoration planners, budget calculators, best deals, cashback offers, and save money on…",
  alternates: {
    canonical: 'https://moneycal.in/festival-planning-shopping/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
