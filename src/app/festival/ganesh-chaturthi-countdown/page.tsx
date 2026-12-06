import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GaneshChaturthiCountdownClient';

export const metadata: Metadata = {
  title: "Ganesh Chaturthi 2026 Countdown",
  description: "Live countdown to Ganesh Chaturthi! Get exact installation muhurat, Ganpati sthapana time & visarjan date for Mumbai.",
  alternates: {
    canonical: 'https://moneycal.in/festival/ganesh-chaturthi-countdown/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
