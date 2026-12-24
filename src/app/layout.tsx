import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import AgeGate from '@/components/layout/AgeGate';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://mmsvault.site';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'MMS – Trending Adult Media Directory',
    template: '%s | MMS',
  },
  description: 'MMS – the premier 18+ adult media directory. Browse trending and latest viral MMS videos. Adults only.',
  keywords: ['MMS', 'viral videos', 'adult media', 'trending videos', 'leaked videos', 'MMS'],
  robots: { index: true, follow: true },
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: 'website',
    siteName: 'MMS',
    url: BASE_URL,
    title: 'MMS – Trending Adult Media Directory',
    description: 'Browse trending and latest viral MMS videos on MMS. Adults only.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'MMS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MMS – Trending Adult Media Directory',
    description: 'Browse trending and latest viral MMS videos on MMS.',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </head>
      <body style={{ background: '#f7f7f7', color: '#111', minHeight: '100vh' }}>
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NPR9Z46W"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <AgeGate>{children}</AgeGate>

        {/* Google Tag Manager */}
        <Script
          id="gtm"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NPR9Z46W"
          strategy="afterInteractive"
        />
        {/* Google Analytics 4 */}
        <Script
          id="ga4-src"
          src="https://www.googletagmanager.com/gtag/js?id=G-WJCMM233DD"
          strategy="afterInteractive"
        />
        <Script
          id="ga4-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-WJCMM233DD');`,
          }}
        />
      </body>
    </html>
  );
}
