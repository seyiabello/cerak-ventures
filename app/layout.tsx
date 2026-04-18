import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'CERAK Ventures — Payless for Home Goodies',
    template: '%s | CERAK Ventures',
  },
  description:
    'CERAK Ventures offers affordable housewares, baby food, beverages, refrigeration parts, wigs, cosmetics, laundry care, and power tool rentals. Payless for Home Goodies.',
  keywords: [
    'housewares',
    'baby food',
    'beverages',
    'refrigeration parts',
    'wigs',
    'cosmetics',
    'laundry care',
    'tool rental',
    'key cutting',
    'CERAK Ventures',
  ],
  authors: [{ name: 'CERAK Ventures' }],
  creator: 'CERAK Ventures',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'CERAK Ventures',
    title: 'CERAK Ventures — Payless for Home Goodies',
    description:
      'Your one-stop shop for housewares, beverages, refrigeration parts, beauty products, and more.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CERAK Ventures — Payless for Home Goodies',
    description: 'Affordable home goods, beauty, beverages & services.',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
