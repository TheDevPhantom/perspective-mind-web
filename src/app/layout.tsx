import Aos from '@/components/AOS/AOS';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Perspective Mind AI',
  description:
    'Empowering education institutions with Two-Factor Knowledge Validation to ensure genuine learning.',
  icons: '/logo.svg',
  openGraph: {
    title: 'Perspective Mind AI',
    description:
      'Empowering education institutions with Two-Factor Knowledge Validation to ensure genuine learning.',
    url: 'https://perspectivemind.ai/',
    siteName: 'Perspective Mind AI',
    images: [
      {
        url: '/twitter-header.png',
        width: 1200,
        height: 630,
        alt: 'Perspective Mind AI'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Perspective Mind AI',
    description:
      'Empowering education institutions with Two-Factor Knowledge Validation to ensure genuine learning.',
    images: ['/twitter-header.png']
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Aos />
        {children}
      </body>
    </html>
  );
}
