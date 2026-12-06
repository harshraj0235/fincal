import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './KarwaChouthMoonriseClient';

export const metadata: Metadata = {
  title: "Karwa Chauth 2026 Moonrise Time",
  description: "Find exact moonrise time for Karwa Chauth in Delhi! Accurate Chandra Darshan timing, puja muhurat & fasting guide for married women.",
  alternates: {
    canonical: 'https://moneycal.in/festival/karwa-chouth-moonrise/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
