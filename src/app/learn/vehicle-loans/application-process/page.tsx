import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ApplicationProcessClient';

export const metadata: Metadata = {
  title: "Car Loan Application Process | कार लोन आवेदन प्रक्रिया",
  description: "Complete step-by-step guide: Online & offline application, approval timeline, documents submission",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
