import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ChhatPujaArghyaClient';

export const metadata: Metadata = {
  title: "Chhath Puja 2026 Arghya Time",
  description: "Find exact Sandhya Arghya (sunset) & Usha Arghya (sunrise) timings for Patna! Complete 4-day Chhath Puja schedule with precise offering times to Surya…",
  alternates: {
    canonical: 'https://moneycal.in/festival/chhat-puja-arghya/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
