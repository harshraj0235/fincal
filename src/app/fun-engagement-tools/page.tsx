import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FunEngagementToolsClient';

export const metadata: Metadata = {
  title: "Festival Fun & Engagement Tools",
  description: "Make festivals super fun! Play Diwali games, create Holi memes, take festival quizzes, design greeting cards, generate AI captions, and entertain your…",
  alternates: {
    canonical: 'https://moneycal.in/fun-engagement-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
