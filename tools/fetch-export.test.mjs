import { test } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const script = join(dirname(fileURLToPath(import.meta.url)), 'fetch-export.mjs')

async function withServer(handler, fn) {
  const server = http.createServer(handler)
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  try { return await fn(`http://127.0.0.1:${server.address().port}`) } finally { server.close() }
}

// spawnSync would block the server's event loop, so use async spawn.
import { spawn } from 'node:child_process'
function run(env, out) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [script], { env: { PATH: process.env.PATH, HIVE_EXPORT_OUT: out, ...env } })
    let stdout = '', stderr = ''
    p.stdout.on('data', (d) => (stdout += d)); p.stderr.on('data', (d) => (stderr += d))
    p.on('close', (code) => resolve({ code, stdout, stderr }))
  })
}
const tmpOut = () => join(mkdtempSync(join(tmpdir(), 'fx-')), 'site-export.json')
const good = { schema: 1, settings: {}, forms: { contact: { key: 'contact', version: 1, title: 'Revenue $10k – $50k' } } }

test('writes the file on a 200 valid export (UTF-8, no BOM)', async () => {
  const out = tmpOut()
  await withServer((req, res) => {
    assert.equal(req.url, '/v1/export')
    assert.equal(req.headers.authorization, 'Bearer tok')
    res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(good))
  }, async (base) => {
    const r = await run({ HIVE_API_URL: base, HIVE_EXPORT_TOKEN: 'tok' }, out)
    assert.equal(r.code, 0, r.stderr)
  })
  const buf = readFileSync(out)
  assert.notEqual(buf[0], 0xef)
  assert.deepEqual(JSON.parse(buf.toString('utf8')), good)
  assert.match(buf.toString('utf8'), /\n {2}"schema"/)
})

test('exits 1 on 401 and does not write', async () => {
  const out = tmpOut()
  await withServer((req, res) => { res.statusCode = 401; res.end('{}') }, async (base) => {
    const r = await run({ HIVE_API_URL: base, HIVE_EXPORT_TOKEN: 'bad' }, out)
    assert.equal(r.code, 1)
    assert.match(r.stderr, /401/)
  })
  assert.equal(existsSync(out), false)
})

test('exits 1 when schema is 2', async () => {
  const out = tmpOut()
  await withServer((req, res) => res.end(JSON.stringify({ ...good, schema: 2 })), async (base) => {
    const r = await run({ HIVE_API_URL: base, HIVE_EXPORT_TOKEN: 't' }, out)
    assert.equal(r.code, 1)
    assert.match(r.stderr, /schema/)
  })
  assert.equal(existsSync(out), false)
})

test('exits 1 on invalid JSON', async () => {
  const out = tmpOut()
  await withServer((req, res) => res.end('<html>'), async (base) => {
    const r = await run({ HIVE_API_URL: base, HIVE_EXPORT_TOKEN: 't' }, out)
    assert.equal(r.code, 1)
  })
})

test('leaves the file untouched and exits 0 without env vars', async () => {
  const out = tmpOut()
  writeFileSync(out, 'keep me')
  const r = await run({}, out)
  assert.equal(r.code, 0)
  assert.match(r.stdout, /Using committed site-export\.json/)
  assert.equal(readFileSync(out, 'utf8'), 'keep me')
})

test('in CI, exits 1 instead of falling back when the API url or token is missing', async () => {
  for (const env of [
    { GITHUB_ACTIONS: 'true' },
    { GITHUB_ACTIONS: 'true', HIVE_API_URL: 'https://api.example.test' },
    { GITHUB_ACTIONS: 'true', HIVE_EXPORT_TOKEN: 't' },
    { DEPLOYMENT_ID: '42' },
  ]) {
    const out = tmpOut()
    writeFileSync(out, 'keep me')
    const r = await run(env, out)
    assert.equal(r.code, 1, JSON.stringify(env))
    assert.match(r.stderr, /HIVE_API_URL and HIVE_EXPORT_TOKEN/)
    assert.doesNotMatch(r.stdout, /Using committed/)
    assert.equal(readFileSync(out, 'utf8'), 'keep me')
  }
})

test('outside CI (GITHUB_ACTIONS not "true", no DEPLOYMENT_ID) the local fallback still applies', async () => {
  const out = tmpOut()
  writeFileSync(out, 'keep me')
  const r = await run({ GITHUB_ACTIONS: 'false', DEPLOYMENT_ID: '' }, out)
  assert.equal(r.code, 0, r.stderr)
  assert.match(r.stdout, /Using committed site-export\.json/)
})
