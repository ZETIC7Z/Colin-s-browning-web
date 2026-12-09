import { readFile } from "node:fs/promises"
import { join } from "node:path"

const sourceBookSlug = "deep-focus"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params

  if (slug !== sourceBookSlug) {
    return new Response("Not Found", { status: 404 })
  }

  const html = await readFile(join(process.cwd(), "public", "site", "books", `${sourceBookSlug}.html`), "utf8")
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  })
}
