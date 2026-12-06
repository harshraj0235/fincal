import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PujaVidhiGeneratorClient';

export const metadata: Metadata = {
  title: "Puja Vidhi Generator",
  description: "Complete authentic puja procedures for all Hindu festivals and deities. Get step-by-step instructions, mantras, samagri lists, and regional variations …",
  alternates: {
    canonical: 'https://moneycal.in/religious/puja-vidhi-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
