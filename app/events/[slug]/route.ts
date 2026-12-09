const legacyEventSlugs = new Set([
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

  if (legacyEventSlugs.has(slug)) {
    return new Response(null, {
      status: 308,
      headers: { Location: "/events" },
    })
  }

  return new Response("Not Found", { status: 404 })
}
