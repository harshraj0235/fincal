import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MasterclassLessonClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Masterclass Lesson',
  description: "Explore Masterclass Lesson on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/masterclass-lesson/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
