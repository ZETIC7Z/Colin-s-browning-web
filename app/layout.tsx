import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://colinabrowning.vercel.app'),
  title: 'Colin Arrott Browning | Author of A Leopard on My Roof',
  description:
    'Meet Colin Arrott Browning, author of A Leopard on My Roof: My World War II Childhood, a memoir of family, memory, and life in Burma.',
  applicationName: 'Colin Arrott Browning',
  openGraph: {
    type: 'website',
    url: 'https://colinabrowning.vercel.app/',
    title: 'Colin Arrott Browning | Author of A Leopard on My Roof',
    description:
      'Discover A Leopard on My Roof: My World War II Childhood by author Colin Arrott Browning.',
    images: [{ url: '/colin-author-portrait.jpg', alt: 'Author Colin Arrott Browning' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colin Arrott Browning | Author of A Leopard on My Roof',
    description:
      'Discover A Leopard on My Roof: My World War II Childhood by author Colin Arrott Browning.',
    images: ['/colin-author-portrait.jpg'],
  },
  icons: {
    icon: [{ url: '/site/assets/images/colin-ch-logo.png', type: 'image/png' }],
    apple: '/site/assets/images/colin-ch-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
