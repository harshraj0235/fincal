import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RegionalLanguageToolsClient';

export const metadata: Metadata = {
  title: "Regional & Language Festival Tools",
  description: "Celebrate festivals in your language! Telugu festival dates, Tamil calendar, Marathi greetings, Onam wishes in Malayalam, and 60+ tools for authentic…",
  alternates: {
    canonical: 'https://moneycal.in/regional-language-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
