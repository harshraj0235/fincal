import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './OfferProposalTemplateBuilderClient';

export const metadata: Metadata = {
  title: "Offer/Proposal Template Builder",
  description: "Create professional business proposals and offers with our comprehensive template builder. Generate detailed proposals for clients with proper structure…",
  alternates: {
    canonical: 'https://moneycal.in/tools/offer-proposal-template-builder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
