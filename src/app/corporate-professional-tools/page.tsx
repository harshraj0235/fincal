import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CorporateProfessionalToolsClient';

export const metadata: Metadata = {
  title: "Corporate & Professional Festival Tools",
  description: "Professional festival solutions for businesses! Corporate Diwali wishes templates, office gift ideas, HR tools, employee engagement, bonus calculators…",
  alternates: {
    canonical: 'https://moneycal.in/corporate-professional-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
