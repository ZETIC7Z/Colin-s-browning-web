const localBaseUrl = process.env.LOCAL_SSR_URL || 'http://localhost:3000'
const previewBaseUrl = process.env.PREVIEW_URL
const productionBaseUrl = process.env.PRODUCTION_URL
const apiKey = process.env.FIRECRAWL_API_KEY
const routes = ['/', '/about', '/books', '/books/a-leopard-on-my-roof', '/contact', '/events']
const legacyPatterns = [
  /Alex Fenwick/i,
  /Fenwick/i,
  /Deep Focus/i,
  /Better Systems/i,
  /The Clarity Habit/i,
  /fenwick\.framer\.website/i,
]

function verifyBrand(html, label, route) {
  const required = route === '/contact' ? ['Colin Arrott Browning'] : ['Colin Arrott Browning', 'A Leopard on My Roof']
  const missing = required.filter((text) => !html.includes(text))
  const leftover = legacyPatterns.filter((pattern) => pattern.test(html)).map((pattern) => pattern.source)

  if (missing.length || leftover.length) {
    throw new Error(`${label}: missing ${missing.join(', ') || 'none'}; legacy matches ${leftover.join(', ') || 'none'}`)
  }

  console.log(`PASS ${label}: branded initial HTML; no legacy strings`)
}

async function verifyLocalRoute(route) {
  const url = new URL(route, localBaseUrl)
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Local SSR request failed (${response.status}): ${url}`)
  verifyBrand(await response.text(), `local clone ${route}`, route)
}

async function verifyFirecrawlRoute(baseUrl, route) {
  if (!apiKey) throw new Error('FIRECRAWL_API_KEY is required for Firecrawl verification')

  const url = new URL(route, baseUrl).toString()
  const response = await fetch('https://api.firecrawl.dev/v2/scrape', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url,
      formats: ['rawHtml', 'markdown'],
      onlyMainContent: false,
    }),
  })

  const result = await response.json()
  if (!response.ok || !result.success) {
    throw new Error(`Firecrawl could not inspect ${url}: ${result.error || response.status}`)
  }

  const data = result.data || result
  if (data.metadata?.statusCode >= 400) {
    throw new Error(`Firecrawl received HTTP ${data.metadata.statusCode} for ${url}: ${data.metadata.error || 'remote access denied'}`)
  }
  if (!data.rawHtml || !data.markdown) throw new Error(`Firecrawl returned no rawHtml/markdown for ${url}`)
  verifyBrand(data.rawHtml, `Firecrawl rawHtml ${route} (${baseUrl})`, route)
  verifyBrand(data.markdown, `Firecrawl markdown ${route} (${baseUrl})`, route)
}

for (const route of routes) await verifyLocalRoute(route)

if (previewBaseUrl) {
  for (const route of routes) await verifyFirecrawlRoute(previewBaseUrl, route)
} else {
  console.log('SKIP Firecrawl preview: set PREVIEW_URL to the public v0 preview URL')
}

if (productionBaseUrl) {
  for (const route of routes) await verifyFirecrawlRoute(productionBaseUrl, route)
} else {
  console.log('SKIP Firecrawl production: set PRODUCTION_URL to enable remote verification')
}
