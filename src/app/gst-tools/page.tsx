import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import GSTToolsClient from './GSTToolsClient';

export const metadata: Metadata = {
  title: 'GST Tools Hub',
  description: 'Explore our comprehensive suite of GST calculators and compliance tools.',
  alternates: { canonical: 'https://moneycal.in/gst-tools/' }
};

export default function GSTToolsPage() {
  return (<><div><GSTToolsClient /></div><SectionIndexLinks section="gst-tools" title="Saare GST Tools" /></>);
}
