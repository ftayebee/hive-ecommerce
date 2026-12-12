// Deploy manifest: records which files a site deploy wrote so the next deploy can remove only those
// that disappeared, never touching hand-placed files in public_html.
//   manifest.mjs build <dir>            -> {"files":[...]} (POSIX relative paths, sorted)
//   manifest.mjs stale <old> <new>      -> one removable path per line
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const MANIFEST_NAME = '.deploy-manifest.json'

/** A manifest path we are willing to delete: relative, clean, not the root .htaccess. */
export function isSafePath(p) {
  if (typeof p !== 'string' || p === '' || p.length > 1024) return false
  if (/[\u0000-\u001f\u007f\\]/.test(p)) return false          // control chars (incl. newline) and backslashes
  if (p.startsWith('/') || /^[A-Za-z]:/.test(p) || p.startsWith('~')) return false
  const parts = p.split('/')
  if (parts.some((s) => s === '' || s === '.' || s === '..')) return false
  if (p === '.htaccess') return false
  if (p === MANIFEST_NAME) return false
  return true
}

function walk(dir, base, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, base, out)
    else if (entry.isFile()) out.push(relative(base, full).split(sep).join('/'))
  }
}

export function buildManifest(dir) {
  const files = []
  walk(dir, dir, files)
  return { files: files.filter((f) => f !== MANIFEST_NAME).sort() }
}

const listOf = (m) => (m && Array.isArray(m.files) ? m.files : [])

export function staleFiles(oldManifest, newManifest) {
  const keep = new Set(listOf(newManifest))
  return listOf(oldManifest).filter((f) => isSafePath(f) && !keep.has(f))
}

function readJson(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')) } catch { return { files: [] } }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [cmd, a, b] = process.argv.slice(2)
  if (cmd === 'build' && a) {
    process.stdout.write(JSON.stringify(buildManifest(a)) + '\n')
  } else if (cmd === 'stale' && a && b) {
    const lines = staleFiles(readJson(a), readJson(b))
    if (lines.length) process.stdout.write(lines.join('\n') + '\n')
  } else {
    console.error('Usage: manifest.mjs build <dir> | stale <old.json> <new.json>')
    process.exit(2)
  }
}
