import { Analytics } from '@vercel/analytics/next'
import { Geist, Newsreader } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const newsreader = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', weight: ['400', '500', '600'] })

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
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f4f0',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.variable} ${newsreader.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
