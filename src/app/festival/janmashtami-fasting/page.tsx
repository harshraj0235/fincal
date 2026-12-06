import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './JanmashtamiFastingClient';

export const metadata: Metadata = {
  title: "Janmashtami 2026 Fasting Time",
  description: "Find exact fasting times, midnight Krishna birth moment & Parana time for Mumbai! Complete Nishitha Kaal & Rohini Nakshatra guide.",
  alternates: {
    canonical: 'https://moneycal.in/festival/janmashtami-fasting/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
