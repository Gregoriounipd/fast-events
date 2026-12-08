import './globals.css';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import { QuoteProvider } from './components/QuoteModal';
import WhatsAppFloat from './components/WhatsAppFloat';

const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

const SITE_URL = 'https://www.adorievents.it';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Adori Events - Feste di Laurea, Compleanni e Diciottesimi',
  description:
    'Organizziamo feste di laurea, compleanni e diciottesimi: location, DJ, audio e luci, foto e video, allestimenti. Chiedi un preventivo gratuito.',
  keywords: 'feste di laurea, compleanni, diciottesimi, organizzazione eventi, party, feste',
  authors: [{ name: 'Adori Events' }],
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [
      { rel: 'icon', url: '/android-chrome-192x192.png', sizes: '192x192' },
      { rel: 'icon', url: '/android-chrome-512x512.png', sizes: '512x512' },
    ],
  },
  openGraph: {
    title: 'Adori Events - Organizzazione Eventi',
    description: 'Feste di laurea, compleanni e diciottesimi che nessuno dimentica.',
    url: SITE_URL,
    siteName: 'Adori Events',
    // L'immagine esiste davvero (prima il link puntava a un og-image.jpg inesistente su .com)
    images: [{ url: '/images/foto12_banner.jpg', width: 1600, height: 907, alt: 'Festa organizzata da Adori Events' }],
    locale: 'it_IT',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Adori Events - Organizzazione Eventi',
    description: 'Feste di laurea, compleanni e diciottesimi che nessuno dimentica.',
    images: ['/images/foto12_banner.jpg'],
  },
};

export const viewport = {
  themeColor: '#0B1020',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EventPlanner',
  name: 'Adori Events',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.jpg`,
  image: `${SITE_URL}/images/foto12_banner.jpg`,
  telephone: '+393272567518',
  description: 'Organizzazione di feste di laurea, compleanni e diciottesimi.',
  vatID: 'IT05752550284',
};

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`${sans.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <QuoteProvider>
          {children}
          <WhatsAppFloat />
        </QuoteProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <GoogleAnalytics gaId="G-5ECQT641VW" />
      </body>
    </html>
  );
}
