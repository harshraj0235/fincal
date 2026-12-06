import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ChristmasCountdownClient';

export const metadata: Metadata = {
  title: "Christmas 2026",
  description: "The most wonderful time of the year is coming! Join millions counting down to Christmas Day with our live timer.",
  alternates: {
    canonical: 'https://moneycal.in/festival/christmas-countdown/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
