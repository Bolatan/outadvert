import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Skyboard Media — Outdoor Advertising in Lagos, Nigeria',
  description:
    'Premium billboards, digital LED screens and street furniture across Lagos. Skyboard Media helps brands own the busiest roads in Nigeria.',
  openGraph: {
    title: 'Skyboard Media — Outdoor Advertising in Lagos',
    description:
      'Premium billboards, digital LED screens and street furniture across Lagos.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-neutral-900 antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
