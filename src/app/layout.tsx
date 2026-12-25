import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'MoneyCal.in - Free Financial Calculators & Tools India',
    template: '%s | MoneyCal.in'
  },
  description: 'MoneyCal: SIP, EMI, income tax (FY 2026-27), PPF, NPS, FD, GST calculators muft, bina login — saath me roz Hindi finance khabar, sarkari naukri, sarkari yojana, sone ke bhav aur IPO ki jaankari, aasan bhasha me.',
  keywords: 'SIP calculator, EMI calculator, income tax calculator, gold rate today, IPO GMP, mutual fund calculator, financial calculator India, MoneyCal',
  metadataBase: new URL('https://moneycal.in'),
  alternates: { types: { 'application/rss+xml': 'https://moneycal.in/feed.xml' } },
  openGraph: {
    siteName: 'MoneyCal.in',
    locale: 'en_IN',
    type: 'website',
  },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  },
  other: { 'google-adsense-account': 'ca-pub-6815277662449747' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/components/I18nProvider";
import NavControls from "@/components/NavControls";
import { AutoBreadcrumbs } from "@/components/Breadcrumbs";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6815277662449747"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <I18nProvider>
          <Header />
          <AutoBreadcrumbs />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <NavControls />
        </I18nProvider>
      </body>
    </html>
  );
}
