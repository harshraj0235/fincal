import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './GSTToolsClient';

export const metadata: Metadata = {
  title: 'GST Tools 2027: GST Calculator HSN ITC Hindi me',
  description: 'GST calculator, reverse GST, HSN finder, ITC checker free. 10000 par 18 percent GST kitna, CGST SGST hisaab.',
  alternates: { canonical: 'https://moneycal.in/gst-tools/' },
  openGraph: { title: 'GST Tools 2027: GST Calculator HSN ITC Hindi me', description: 'GST calculator, reverse GST, HSN finder, ITC checker free. 10000 par 18 percent GST kitna, CGST SGST hisaab.', url: 'https://moneycal.in/gst-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="gst-tools" /><SectionIndexLinks section="gst-tools" title="Saare GST Tools" /></>);
}
