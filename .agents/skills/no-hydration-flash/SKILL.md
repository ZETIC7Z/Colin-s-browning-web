# No hydration flash

## Permanent rules

- Never use `useEffect`, `MutationObserver`, or client-side DOM scripts to replace initial page text, author details, images, or branding.
- Keep server-rendered HTML and the initial client render identical. Prefer Server Components and render final copy, image URLs, and metadata directly from the source of truth.
- Before marking a change complete, inspect the raw HTTP response before JavaScript runs. It must contain the final author name and book title and contain none of the known template placeholders: `Alex Fenwick`, `Fenwick`, `Deep Focus`, `Better Systems`, `The Clarity Habit`, `Sanna Granqvist`, or `fenwick.framer.website`.
- Verify the homepage and book-detail route at mobile and desktop sizes. Check image `src` and `alt` values in the initial markup.
