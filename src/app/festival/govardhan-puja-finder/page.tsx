import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GovardhanPujaFinderClient';

export const metadata: Metadata = {
  title: "Govardhan Puja 2026",
  description: "Find exact Govardhan Puja date, Annakut muhurat & Krishna worship timings!",
  alternates: {
    canonical: 'https://moneycal.in/festival/govardhan-puja-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
