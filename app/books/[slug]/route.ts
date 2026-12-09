import { readFile } from "node:fs/promises"
import { join } from "node:path"

const bookPage = "deep-focus.html"
const legacyBookSlugs = new Set(["deep-focus", "better-systems", "the-clarity-habit"])
const bookSlug = "a-leopard-on-my-roof"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  if (legacyBookSlugs.has(slug) && slug !== bookSlug) {
    return new Response(null, {
      status: 308,
      headers: { Location: `/books/${bookSlug}` },
    })
  }

  if (slug !== bookSlug) {
    return new Response("Not Found", { status: 404 })
  }

  const html = await readFile(join(process.cwd(), "public", "site", "books", bookPage), "utf8")
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  })
}
