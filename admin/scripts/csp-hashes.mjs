// After `nuxt generate`: the client-only build still has two inline scripts in every HTML file
// (the entry import map and `window.__NUXT__ = { config }`). The CSP in public/.htaccess allows
// `script-src 'self'` only, so this adds a sha256 hash for each inline script to that directive
// in the generated .htaccess. Values change per build (the config carries the build id).
// Usage: node scripts/csp-hashes.mjs [publicDir]   (default: $ADMIN_OUTPUT_DIR/public or .output/public)
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const EXECUTABLE_TYPES = new Set(['', 'module', 'importmap', 'text/javascript', 'application/javascript'])

/** CSP source expressions for the executable inline <script> elements in one HTML document. */
export function inlineScriptHashes(html) {
  const out = []
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1]
    if (/\ssrc\s*=/i.test(attrs)) continue
    const type = (/\stype\s*=\s*["']?([^"'\s>]+)/i.exec(attrs)?.[1] ?? '').toLowerCase()
    if (!EXECUTABLE_TYPES.has(type)) continue // JSON data blocks are never executed
    out.push(`'sha256-${createHash('sha256').update(m[2], 'utf8').digest('base64')}'`)
  }
  return out
}

/** Rewrites the CSP's script-src directive to `'self'` plus the given hashes. */
export function applyScriptHashes(htaccess, hashes) {
  const re = /(Content-Security-Policy "[^"]*?script-src 'self')[^;"]*/
  if (!re.test(htaccess)) throw new Error("no Content-Security-Policy with script-src 'self' found in .htaccess")
  return htaccess.replace(re, (_, head) => [head, ...hashes].join(' '))
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name)
    if (e.isDirectory()) return e.name === '_nuxt' ? [] : htmlFiles(p)
    return e.name.endsWith('.html') ? [p] : []
  })
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const dir = resolve(process.argv[2] ?? join(process.env.ADMIN_OUTPUT_DIR || '.output', 'public'))
  const hashes = [...new Set(htmlFiles(dir).flatMap((f) => inlineScriptHashes(readFileSync(f, 'utf8'))))].sort()
  const file = join(dir, '.htaccess')
  try {
    writeFileSync(file, applyScriptHashes(readFileSync(file, 'utf8'), hashes))
  } catch (e) {
    console.error(`csp-hashes: ${e.message}`)
    process.exit(1)
  }
  console.log(`csp-hashes: ${hashes.length} inline script hash(es) added to ${file}`)
}
