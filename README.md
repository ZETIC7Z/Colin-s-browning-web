# Colin Arrott Browning — Author Site

A Next.js application serving a locally stored Framer site export, with a small shared browser-side rebrand layer and a dedicated book-detail experience.

## Current updates

- `/books/a-leopard-on-my-roof` serves the custom book-detail page. Legacy book slugs redirect to it; unrelated book slugs return 404.
- The book-detail page uses the local cover and author portrait assets in `public/`. Images preserve their natural aspect ratio and are not cropped.
- Author portraits on the exported Framer pages are also fitted to their full image dimensions.
- The floating template button has been removed. The navigation menu’s “Get template” action now opens Colin’s Amazon Author Store; the existing footer link remains available.
- The shared Framer-page copy and asset adjustments live in `public/site/author-rebrand.js`.

## Author and book

- **Author:** Colin Arrott Browning
- **Book:** *A Leopard on My Roof: My World War II Childhood*
- **Amazon book page:** https://www.amazon.com/Leopard-My-Roof-World-Childhood-ebook/dp/B0GMXGR6PL?ref_=ast_author_mpb
- **Amazon author page:** https://www.amazon.com/stores/Mr.-Colin-Arrott-Browning/author/B0GN9RKQD7?ref=ap_rdr&shoppingPortalEnabled=true
- **Cover image:** `public/colin-book-cover.jpg`
- **Author portrait:** `public/colin-author-portrait.jpg`
- **Wildlife portrait:** `public/colin-author-wildlife.jpg`

## Tech stack

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4 with PostCSS
- pnpm package management
- Static HTML, CSS, JavaScript, and media exported from Framer under `public/site/`

There is no database or authentication integration in the current site. Framer-exported pages are served as static assets; route handling and the book detail endpoint are implemented in `app/`.

## Development and deployment

Install dependencies with `pnpm install`, start the development server with `pnpm dev`, and create the production build with `pnpm build`. Vercel deploys the Next.js application from the repository root using the standard Next.js build output.

The home route redirects to `/site/index.html`. Exported pages and their internal links are available under `/site/`, including `/site/books`, `/site/about`, `/site/events`, and `/site/books/deep-focus`.
