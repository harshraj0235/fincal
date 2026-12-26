import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BlogClient';

export const metadata: Metadata = {
    robots: { index: false, follow: true },
  title: "Personal Finance Blog",
  description: "Expert financial guides, investing tips, tax updates, and money management insights.",
  alternates: {
    canonical: 'https://moneycal.in/blog/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
