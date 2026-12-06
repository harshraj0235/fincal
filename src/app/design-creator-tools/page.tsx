import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DesignCreatorToolsClient';

export const metadata: Metadata = {
  title: "Festival Design & Creator Tools",
  description: "Create stunning festival content! Design Diwali banners, Navratri invitations, greeting cards, social media posts, AI posters, rangoli patterns - all with…",
  alternates: {
    canonical: 'https://moneycal.in/design-creator-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
