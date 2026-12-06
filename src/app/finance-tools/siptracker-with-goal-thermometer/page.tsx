import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPTrackerWithGoalThermometerClient';

export const metadata: Metadata = {
  title: "SIP Tracker with Goal Thermometer",
  description: "Track your SIP investments with visual goal thermometers. Monitor progress towards financial goals and stay motivated with interactive progress tracking.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/siptracker-with-goal-thermometer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
