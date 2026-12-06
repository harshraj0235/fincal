import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalCountdownClockClient';

export const metadata: Metadata = {
  title: "⏰ Festival Countdown Clock",
  description: "A Festival Countdown Clock is a real-time timer that shows exactly how many days, hours, minutes, and seconds remain until an Indian festival begins.",
  alternates: {
    canonical: 'https://moneycal.in/festival/festival-countdown-clock/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
