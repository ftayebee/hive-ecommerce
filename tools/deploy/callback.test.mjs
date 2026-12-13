import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createHmac } from 'node:crypto'
import { execFile } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const script = join(dirname(fileURLToPath(import.meta.url)), 'callback.mjs')

function run(env) {
  return new Promise((resolve) => {
    execFile('node', [script, ...(env.__args ?? [])], { env: { PATH: process.env.PATH, ...env, __args: undefined } }, (err, stdout, stderr) => {
      resolve({ code: err ? err.code : 0, stdout, stderr })
    })
  })
}

function server() {
  const seen = []
  const srv = createServer((req, res) => {
    const chunks = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => { seen.push({ url: req.url, headers: req.headers, raw: Buffer.concat(chunks) }); res.end('{"ok":true}') })
  })
  return new Promise((resolve) => srv.listen(0, '127.0.0.1', () => resolve({ srv, seen, base: `http://127.0.0.1:${srv.address().port}` })))
}

test('signs the exact body bytes and sends the contract fields', async () => {
  const { srv, seen, base } = await server()
  try {
    const r = await run({
      __args: ['failed', 'Step "Build" failed – ünï'],
      DEPLOYMENT_ID: '42', HIVE_API_URL: base + '/', DEPLOY_CALLBACK_SECRET: 's3cret',
      GITHUB_SERVER_URL: 'https://github.com', GITHUB_REPOSITORY: 'o/r', GITHUB_RUN_ID: '99',
    })
    assert.equal(r.code, 0, r.stderr)
    assert.equal(seen.length, 1)
    const [req] = seen
    assert.equal(req.url, '/v1/deployments/42/status')
    assert.equal(req.headers['content-type'], 'application/json')
    const expected = createHmac('sha256', 's3cret').update(req.raw).digest('hex')
    assert.equal(req.headers['x-hive-signature'], `sha256=${expected}`)
    assert.deepEqual(JSON.parse(req.raw.toString('utf8')), {
      deploymentId: '42', status: 'failed', runUrl: 'https://github.com/o/r/actions/runs/99', message: 'Step "Build" failed – ünï',
    })
    assert.ok(!r.stdout.includes('s3cret') && !r.stderr.includes('s3cret'))
  } finally { srv.close() }
})

test('omits runUrl and message when not available', async () => {
  const { srv, seen, base } = await server()
  try {
    const r = await run({ __args: ['running'], DEPLOYMENT_ID: '7', HIVE_API_URL: base, DEPLOY_CALLBACK_SECRET: 'k' })
    assert.equal(r.code, 0, r.stderr)
    assert.deepEqual(JSON.parse(seen[0].raw.toString()), { deploymentId: '7', status: 'running' })
  } finally { srv.close() }
})

test('skips without a deployment id', async () => {
  const { srv, seen, base } = await server()
  try {
    const r = await run({ __args: ['running'], HIVE_API_URL: base, DEPLOY_CALLBACK_SECRET: 'k' })
    assert.equal(r.code, 0)
    assert.match(r.stdout, /No deployment id, skipping callback/)
    assert.equal(seen.length, 0)
  } finally { srv.close() }
})

test('rejects an invalid status and a non-numeric id', async () => {
  const a = await run({ __args: ['succeeded'], DEPLOYMENT_ID: '1', HIVE_API_URL: 'http://127.0.0.1:1', DEPLOY_CALLBACK_SECRET: 'k' })
  assert.notEqual(a.code, 0)
  const b = await run({ __args: ['running'], DEPLOYMENT_ID: '../x', HIVE_API_URL: 'http://127.0.0.1:1', DEPLOY_CALLBACK_SECRET: 'k' })
  assert.notEqual(b.code, 0)
})

test('exits non-zero when the API rejects the callback', async () => {
  const srv = createServer((req, res) => { req.resume(); res.statusCode = 401; res.end('{}') })
  await new Promise((r) => srv.listen(0, '127.0.0.1', r))
  try {
    const r = await run({ __args: ['running'], DEPLOYMENT_ID: '1', HIVE_API_URL: `http://127.0.0.1:${srv.address().port}`, DEPLOY_CALLBACK_SECRET: 'k' })
    assert.notEqual(r.code, 0)
  } finally { srv.close() }
})

test('a hung API times out instead of hanging the step', async () => {
  const srv = createServer((req) => { req.resume() }) // never responds
  await new Promise((r) => srv.listen(0, '127.0.0.1', r))
  try {
    const t = Date.now()
    const r = await run({ __args: ['running'], DEPLOYMENT_ID: '1', HIVE_API_URL: `http://127.0.0.1:${srv.address().port}`, DEPLOY_CALLBACK_SECRET: 'k', CALLBACK_TIMEOUT_MS: '200' })
    assert.notEqual(r.code, 0)
    assert.ok(Date.now() - t < 10000)
  } finally { srv.closeAllConnections?.(); srv.close() }
})
