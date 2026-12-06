import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CustomerPersonaBuilderClient';

export const metadata: Metadata = {
  title: "Customer Persona Builder",
  description: "Create detailed customer personas to understand your target audience better. Build comprehensive buyer profiles for effective marketing and business…",
  alternates: {
    canonical: 'https://moneycal.in/tools/customer-persona-builder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
