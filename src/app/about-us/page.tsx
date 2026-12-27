import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AboutUsClient';

export const metadata: Metadata = {
  title: 'About MoneyCal — Paison ka Hisaab, Aasan Hindi Me',
  description: 'MoneyCal free Hindi finance website hai: 150+ calculators, finance guides, sarkari naukri, yojana aur daily rates. Sansthapak Harsh Raj, jaankari official sources se jaanchi hui.',
  alternates: {
    canonical: 'https://moneycal.in/about-us/'
  },
  openGraph: {
    title: 'About MoneyCal — Paison ka Hisaab, Aasan Hindi Me',
    description: 'Free Hindi finance calculators, guides, sarkari naukri aur yojana jaankari — official sources se jaanchi hui.',
    url: 'https://moneycal.in/about-us/',
    siteName: 'MoneyCal.in',
    locale: 'hi_IN',
    type: 'website'
  }
};

export default function Page() {
  return <ClientComponent />;
}
