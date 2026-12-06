import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalInformationHistoryClient';

export const metadata: Metadata = {
  title: "Festival Information & History Tools",
  description: "Discover why Diwali is celebrated, learn Holi story origins, explore festival history of India, and gain deep cultural insights with 55+ educational tools…",
  alternates: {
    canonical: 'https://moneycal.in/festival-information-history/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
