import { createHash } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { applyScriptHashes, inlineScriptHashes } from '../../scripts/csp-hashes.mjs'

const sha = (s: string) => `'sha256-${createHash('sha256').update(s, 'utf8').digest('base64')}'`

describe('inlineScriptHashes', () => {
  it('hashes executable inline scripts (classic, module, importmap) and skips data blocks and src scripts', () => {
    const html = '<head><script type="importmap">{"imports":{}}</script><script type="module" src="/_nuxt/a.js" crossorigin></script></head>'
      + '<body><script>window.__NUXT__={}</script><script type="application/json" id="__NUXT_DATA__">[1]</script>'
      + '<script type="module">import "/x.js"</script></body>'
    expect(inlineScriptHashes(html)).toEqual([sha('{"imports":{}}'), sha('window.__NUXT__={}'), sha('import "/x.js"')])
  })
})

describe('applyScriptHashes', () => {
  const htaccess = `<IfModule mod_headers.c>\n  Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'"\n</IfModule>\n`

  it('adds the hashes to script-src only', () => {
    const out = applyScriptHashes(htaccess, ["'sha256-AAA='", "'sha256-BBB='"])
    expect(out).toContain(`script-src 'self' 'sha256-AAA=' 'sha256-BBB='; style-src 'self' 'unsafe-inline'`)
    expect(out).toContain(`default-src 'self';`)
  })

  it('replaces hashes from an earlier run instead of piling them up', () => {
    const once = applyScriptHashes(htaccess, ["'sha256-OLD='"])
    expect(applyScriptHashes(once, ["'sha256-NEW='"])).toContain(`script-src 'self' 'sha256-NEW='; style`)
  })

  it('throws when the .htaccess has no CSP script-src to extend', () => {
    expect(() => applyScriptHashes('Options -Indexes\n', ["'sha256-AAA='"])).toThrow(/script-src/)
  })
})
