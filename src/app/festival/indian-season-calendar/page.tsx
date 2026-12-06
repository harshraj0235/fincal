import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IndianSeasonCalendarClient';

export const metadata: Metadata = {
  title: "Ritu Chakra | ऋतु चक्र",
  description: "The Ritu Chakra or Indian Season Calendar is the ancient Vedic system of dividing the year into 6 seasons (षड्ऋतु - Shad Ritu) instead of the conventional…",
  alternates: {
    canonical: 'https://moneycal.in/festival/indian-season-calendar/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
