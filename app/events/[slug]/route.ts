import { readFile } from "node:fs/promises"
import { join } from "node:path"

const sourceEventSlugs = new Set([
  "author-qa-session",
  "better-systems-webinar",
  "book-signing-clarity-habit",
  "focus-productivity-workshop",
  "lecture-psychology-focus",
])

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  if (!sourceEventSlugs.has(slug)) {
    return new Response("Not Found", { status: 404 })
  }

  const html = await readFile(join(process.cwd(), "public", "site", "events", `${slug}.html`), "utf8")
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  })
}
