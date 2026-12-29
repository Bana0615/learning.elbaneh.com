// --- React ---
import React from 'react';

// --- Next / Framework ---
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { config } from '@fortawesome/fontawesome-svg-core';

// --- Components ---
import AnalyticsInitializer from '@/components/AnalyticsInitializer';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import JsonLd from '@/components/seo/JsonLd';

// --- Utils ---
import { generateMetadata } from '@/utils/metadata';
import { generateViewport } from '@/utils/viewport';

// --- Styles ---
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';

config.autoAddCss = false;

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = generateMetadata();
export const viewport: Viewport = generateViewport();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-grow px-6 py-12">{children}</main>
        <Footer />
        <JsonLd />
        <AnalyticsInitializer />
      </body>
    </html>
  );
}
