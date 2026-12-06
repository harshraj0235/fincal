import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalClashCheckerClient';

export const metadata: Metadata = {
  title: "Festival Clash Checker",
  description: "Intelligent Multi-Festival Conflict Detector for Perfect Event Planning",
  alternates: {
    canonical: 'https://moneycal.in/festival/festival-clash-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
