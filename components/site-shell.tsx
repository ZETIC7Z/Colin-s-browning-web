import Link from 'next/link'
import type { ReactNode } from 'react'

const navigation = [
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/events', label: 'Events' },
  { href: '/contact', label: 'Contact' },
]

function NavigationLinks() {
  return (
    <>
      {navigation.map((item) => (
        <Link href={item.href} key={item.href}>
          {item.label}
        </Link>
      ))}
    </>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="Colin Arrott Browning home">
        Colin Arrott Browning
      </Link>
      <nav className="desktop-navigation" aria-label="Main navigation">
        <NavigationLinks />
      </nav>
      <details className="mobile-navigation">
        <summary>Menu</summary>
        <nav aria-label="Main navigation">
          <NavigationLinks />
        </nav>
      </details>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="footer-wordmark" href="/">
          Colin Arrott Browning
        </Link>
        <nav aria-label="Footer navigation">
          <NavigationLinks />
        </nav>
      </div>
      <p className="footer-note">Author of A Leopard on My Roof: My World War II Childhood</p>
    </footer>
  )
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
