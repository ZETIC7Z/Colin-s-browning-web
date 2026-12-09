import { readdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'

const siteRoot = path.join(process.cwd(), 'public/site')
const imageRoot = path.join(siteRoot, 'assets/images')

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(entryPath)))
    else files.push(entryPath)
  }
  return files
}

function normalizeImagePaths(content) {
  content = content
    .replace(/\.\.\/site\/assets\/images\//g, '../assets/images/')
    .replace(/\.\/site\/assets\/images\//g, './assets/images/')
    .replace(/(?<![./])(?<!\/site)\/assets\/images\//g, '/site/assets/images/')
  return content.replace(/https:\/\/framerusercontent\.com\/images\/([^?\s"'`<>]+)(?:\?[^\s"'`<>]*)?/g, (url, filename) =>
    existsSync(path.join(imageRoot, filename)) ? `/site/assets/images/${filename}` : url,
  )
}

let updated = 0
for (const filePath of await walk(siteRoot)) {
  if (filePath.endsWith('/author-rebrand.js')) continue
  if (!['.html', '.js', '.mjs'].includes(path.extname(filePath).toLowerCase())) continue
  const original = await readFile(filePath)
  if (original.includes(0)) continue
  const changed = Buffer.from(normalizeImagePaths(original.toString('utf8')))
  if (changed.equals(original)) continue
  await writeFile(filePath, changed)
  updated += 1
}

console.log(`Normalized image references in ${updated} cloned-site source files.`)
