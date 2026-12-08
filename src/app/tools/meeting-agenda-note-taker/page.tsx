import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MeetingAgendaNoteTakerClient';

export const metadata: Metadata = {
  title: 'Meeting Agenda Note Taker',
  description: "Explore Meeting Agenda Note Taker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/meeting-agenda-note-taker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
