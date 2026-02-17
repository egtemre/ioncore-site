import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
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
  metadataBase: new URL('https://ioncore.energy'),
  title: {
    default: "IonCore Energy Inc. | Clean Energy Innovation",
    template: "%s | IonCore Energy Inc."
  },
  description: "Advanced energy storage solutions and solid-state electrochemistry from Oshawa, Ontario. Leading innovation in batteries, semiconductors, hydrogen, and fuel cell technologies.",
  keywords: [
    'energy storage',
    'solid-state batteries',
    'electrochemistry',
    'clean energy',
    'battery technology',
    'hydrogen fuel cells',
    'semiconductor materials',
    'renewable energy',
    'Oshawa Ontario',
    'IonCore Energy'
  ],
  authors: [{ name: 'IonCore Energy Inc.' }],
  creator: 'IonCore Energy Inc.',
  publisher: 'IonCore Energy Inc.',
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://ioncore.energy',
    title: 'IonCore Energy Inc. | Clean Energy Innovation',
    description: 'Advanced energy storage solutions and solid-state electrochemistry from Oshawa, Ontario.',
    siteName: 'IonCore Energy Inc.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'IonCore Energy Inc.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IonCore Energy Inc. | Clean Energy Innovation',
    description: 'Advanced energy storage solutions and solid-state electrochemistry from Oshawa, Ontario.',
    images: ['/og-image.jpg'],
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
