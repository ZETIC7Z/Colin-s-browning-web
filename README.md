# Colin Arrott Browning — Author Site

A native Next.js 16 site for author Colin Arrott Browning. Each route is server-rendered from the same content that hydrates in the browser, so branding and copy are correct in the first HTML response.

## Pages and content

- `/` introduces Colin and features *A Leopard on My Roof: My World War II Childhood*.
- `/about`, `/books`, `/books/a-leopard-on-my-roof`, `/events`, and `/contact` are native App Router pages.
- The former book detail URL redirects to the canonical memoir page; unsupported book and event slugs return 404.
- Author, book, and event content lives in `.v0-cms/` and is read in Server Components. Run `npx v0-cms start` to edit it in the CMS dashboard.
- Author and book images are local files in `public/` and are rendered with descriptive alt text without cropping.
- The legacy exported HTML and DOM-replacement script are not part of the active page-rendering path.

## Author and book

- **Author:** Colin Arrott Browning
- **Book:** *A Leopard on My Roof: My World War II Childhood*
- **Amazon book page:** https://www.amazon.com/Leopard-My-Roof-World-Childhood-ebook/dp/B0GMXGR6PL?ref_=ast_author_mpb
- **Amazon author page:** https://www.amazon.com/stores/Mr.-Colin-Arrott-Browning/author/B0GN9RKQD7?ref=ap_rdr&shoppingPortalEnabled=true
- **Cover image:** `public/colin-book-cover.jpg`
- **Author portrait:** `public/colin-author-portrait.jpg`

## Tech stack and verification

- Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and pnpm
- Agent conventions are in `.agents/skills/no-hydration-flash/SKILL.md`.
- The local `.mcp.json` configures Playwright and Firecrawl MCP servers; it is ignored by Git to avoid committing local agent configuration.
- `.env.example` documents `FIRECRAWL_API_KEY`; keep actual secrets in ignored environment files.
- Run `pnpm build` for a production build. Run `pnpm verify:ssr` with `PREVIEW_URL` and `FIRECRAWL_API_KEY` set to check raw local HTML and Firecrawl output for the preview and production routes.
