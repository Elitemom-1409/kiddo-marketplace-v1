import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { CartProvider } from '@/lib/cart-context';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://kiddokount.com';

export const metadata: Metadata = {
  title: {
    default: 'Kiddo Kount - Best Kids Products Marketplace & Price Comparison',
    template: '%s | Kiddo Kount',
  },
  description:
    'Discover the best products for kids! Compare prices across Amazon, Flipkart, Meesho & more. Shop cute clothing, toys, stationery, baby products & accessories at the best prices. AI-powered product discovery, print-on-demand custom gifts.',
  keywords: [
    'kids products',
    'baby products',
    'children clothes',
    'price comparison',
    'kids toys',
    'print on demand for kids',
    'kiddo kount',
    'kids marketplace India',
    'best kids products online',
    'baby products India',
    'kids clothing India',
    'educational toys',
    'kids gifts',
    'back to school supplies',
    'kids fashion',
    'newborn essentials',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Kiddo Kount',
    title: 'Kiddo Kount - Best Kids Products Marketplace & Price Comparison',
    description:
      'Discover the best products for kids! Compare prices across Amazon, Flipkart, Meesho & more. Shop cute clothing, toys & more at the best prices.',
    images: [{ url: `${siteUrl}/images/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kiddo Kount - Best Kids Products Marketplace & Price Comparison',
    description:
      'Discover the best products for kids! Compare prices & shop cute clothing, toys & more.',
    images: [`${siteUrl}/images/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    types: {
      'application/llms.txt': `${siteUrl}/llms.txt`,
    },
  },
  verification: {
    google: 'your-google-site-verification-code', // Replace with actual verification code
  },
  category: 'shopping',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Kiddo Kount',
              url: siteUrl,
              potentialAction: {
                '@type': 'SearchAction',
                target: `${siteUrl}/search?q={search_term_string}`,
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Kiddo Kount',
              url: siteUrl,
              logo: `${siteUrl}/images/logo.png`,
              description: 'Kids products price comparison marketplace',
              foundingDate: '2026',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-1800-123-KIDDO',
                contactType: 'customer service',
                availableLanguage: ['English', 'Hindi'],
              },
              sameAs: [
                'https://facebook.com/kiddokount',
                'https://instagram.com/kiddokount',
                'https://twitter.com/kiddokount',
              ],
            }),
          }}
        />
        {/* llms.txt discovery link */}
        <link rel="llms.txt" href={`${siteUrl}/llms.txt`} />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-white via-pink-50 to-purple-50">
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
