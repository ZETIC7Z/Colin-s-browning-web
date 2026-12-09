import { readFile } from "node:fs/promises"
import { join } from "node:path"

const eventPages: Record<string, string> = {
  "author-qa-session": "author-qa-session.html",
  "better-systems-webinar": "better-systems-webinar.html",
  "book-signing-clarity-habit": "book-signing-clarity-habit.html",
  "focus-productivity-workshop": "focus-productivity-workshop.html",
  "lecture-psychology-focus": "lecture-psychology-focus.html",
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const fileName = eventPages[slug]

  if (!fileName) {
    return new Response("Not Found", { status: 404 })
  }

  const html = await readFile(join(process.cwd(), "public", "site", "events", fileName), "utf8")
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  })
}
