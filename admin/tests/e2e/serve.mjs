// Minimal static server with an SPA fallback (like admin/public/.htaccess), for the e2e build only.
// It sends the Content-Security-Policy from the generated .htaccess, so every spec runs under it.
// Usage: node tests/e2e/serve.mjs <dir> <port>
import { createReadStream, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.output-e2e/public')
const port = Number(process.argv[3] ?? 3199)
// The e2e API base is this same origin, so 'self' in connect-src covers the mocked /v1 calls.
const csp = /Content-Security-Policy "([^"]+)"/.exec(readFileSync(join(root, '.htaccess'), 'utf8'))?.[1]
if (!csp) throw new Error('no Content-Security-Policy in the generated .htaccess')
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.ico': 'image/x-icon',
}

function fileFor(urlPath) {
  const rel = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^([/\\])+/, '')
  const full = join(root, rel)
  if (!full.startsWith(root)) return null
  try {
    if (statSync(full).isFile()) return full
  } catch {}
  return null
}

createServer((req, res) => {
  const file = fileFor(req.url ?? '/') ?? join(root, 'index.html')
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': csp })
  createReadStream(file).pipe(res)
}).listen(port, '127.0.0.1', () => console.log(`serving ${root} on http://127.0.0.1:${port}`))
