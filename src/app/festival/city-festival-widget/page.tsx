import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CityFestivalWidgetClient';

export const metadata: Metadata = {
  title: "Festival Calendar Widget",
  description: "A Festival Calendar Widget is an embeddable, interactive component that displays Indian festival dates and details on any website.",
  alternates: {
    canonical: 'https://moneycal.in/festival/city-festival-widget/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
