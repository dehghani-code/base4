import type { Metadata } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: {
    default: 'FORMA ARCHITECTS — Spaces That Speak',
    template: '%s — FORMA ARCHITECTS',
  },
  description:
    'FORMA is an international architecture studio shaping light, form and purpose into enduring buildings across Lahore, Islamabad and Dubai.',
  keywords: [
    'architecture studio',
    'FORMA Architects',
    'modern architecture',
    'brutalist architecture',
    'residential architecture',
    'architectural portfolio',
  ],
  openGraph: {
    title: 'FORMA ARCHITECTS — Spaces That Speak',
    description:
      'Architecture shaped by light, form & purpose. Selected work and studio practice of FORMA Architects.',
    type: 'website',
    siteName: 'FORMA Architects',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
