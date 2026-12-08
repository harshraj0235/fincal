import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StudyAbroadClient';

export const metadata: Metadata = {
  title: 'Study Abroad',
  description: "Explore Study Abroad on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/study-abroad/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
