import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PongalCalendarClient';

export const metadata: Metadata = {
  title: "Pongal 2026",
  description: "Complete 4-day Pongal calendar for Chennai: Bhogi, Thai Pongal, Mattu Pongal & Kaanum Pongal with exact Makar Sankranti time, Punya Kaal & sunrise timings.",
  alternates: {
    canonical: 'https://moneycal.in/festival/pongal-calendar/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
