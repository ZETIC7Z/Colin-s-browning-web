import Image from 'next/image'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { SiteShell } from '@/components/site-shell'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'About Colin Arrott Browning',
  description:
    'Learn about Colin Arrott Browning, author of A Leopard on My Roof and memoirist of a World War II childhood in Burma.',
}

export default async function AboutPage() {
  const author = await cms.getEntry('authors', 'colin-arrott-browning')
  if (!author) notFound()

  return (
    <SiteShell>
      <main id="main-content" className="inner-page page-width">
        <div className="about-layout">
          <article className="about-copy">
            <p className="eyebrow">Author &amp; memoirist</p>
            <h1 className="page-title font-serif">About {author.data.name}</h1>
            <div className="prose">
              <Content markdown={author.data.about} />
            </div>
          </article>
          <figure className="about-portrait">
            <Image
              src={author.data.portrait}
              alt="Colin Arrott Browning, author of A Leopard on My Roof"
              width={720}
              height={900}
              sizes="(max-width: 760px) 80vw, 38vw"
              priority
            />
            <figcaption className="image-caption">Colin Arrott Browning</figcaption>
          </figure>
        </div>
      </main>
    </SiteShell>
  )
}
