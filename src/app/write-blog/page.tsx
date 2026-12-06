import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WriteBlogClient';

export const metadata: Metadata = {
  title: "Write for Our Finance Blog",
  description: "We publish articles that provide valuable insights, practical advice, and expert analysis on personal finance, investing, taxation, retirement planning…",
  alternates: {
    canonical: 'https://moneycal.in/write-blog/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
