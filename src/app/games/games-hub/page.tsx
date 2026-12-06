import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GamesHubClient';

export const metadata: Metadata = {
  title: "Learn Money, Play Games",
  description: "Master budgeting, investing, and financial literacy through interactive games. No real money needed — just your brain!",
  alternates: {
    canonical: 'https://moneycal.in/games/games-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
