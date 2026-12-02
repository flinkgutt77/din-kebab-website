// app/layout.tsx
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { CartProvider } from '@/lib/cart'
import { SITE_URL, restaurantJsonLd } from '@/lib/site'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-poppins',
})

const TITLE = 'Din Kebab og Pizza Lambertseter | Kebab, Pizza & Burger i Oslo'
const DESCRIPTION =
  'Din Kebab og Pizza i Feltspatveien 25 på Lambertseter – kebab, pizza og burger til takeaway for Lambertseter, Nordstrand og resten av Oslo. Åpent alle dager. Ring 22 28 40 00.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['kebab Lambertseter', 'pizza Lambertseter', 'takeaway Nordstrand', 'kebab Oslo', 'pizza Nordstrand', 'burger Lambertseter'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'nb_NO',
    url: '/',
    siteName: 'Din Kebab og Pizza',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no" className={poppins.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd()).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body style={{ fontFamily: 'var(--font-poppins), sans-serif' }}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
