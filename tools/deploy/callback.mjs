// Reports build progress to the API: POST {HIVE_API_URL}/v1/deployments/{id}/status, signed with HMAC-SHA256.
//   callback.mjs <running|success|failed> [message]
import { createHmac } from 'node:crypto'

const [status, message] = process.argv.slice(2)
const env = process.env

if (!env.DEPLOYMENT_ID) {
  console.log('No deployment id, skipping callback')
  process.exit(0)
}
if (!['running', 'success', 'failed'].includes(status)) {
  console.error('callback: status must be running, success or failed')
  process.exit(2)
}
if (!/^\d+$/.test(env.DEPLOYMENT_ID)) {
  console.error('callback: DEPLOYMENT_ID must be numeric')
  process.exit(2)
}
if (!env.HIVE_API_URL || !env.DEPLOY_CALLBACK_SECRET) {
  console.error('callback: HIVE_API_URL and DEPLOY_CALLBACK_SECRET are required')
  process.exit(2)
}

const body = { deploymentId: env.DEPLOYMENT_ID, status }
if (env.GITHUB_SERVER_URL && env.GITHUB_REPOSITORY && env.GITHUB_RUN_ID) {
  body.runUrl = `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`
}
if (message) body.message = String(message).slice(0, 1900)

// Sign the exact bytes that are sent.
const raw = Buffer.from(JSON.stringify(body), 'utf8')
const signature = createHmac('sha256', env.DEPLOY_CALLBACK_SECRET).update(raw).digest('hex')
const url = `${env.HIVE_API_URL.replace(/\/+$/, '')}/v1/deployments/${env.DEPLOYMENT_ID}/status`

let lastError = ''
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-Hive-Signature': `sha256=${signature}` },
      body: raw,
      signal: AbortSignal.timeout(Number(env.CALLBACK_TIMEOUT_MS) || 15000),
    })
    if (res.ok) {
      console.log(`Callback "${status}" accepted`)
      process.exit(0)
    }
    lastError = `HTTP ${res.status}`
    if (res.status < 500) break // a client error will not fix itself
  } catch (e) {
    lastError = e.message
  }
  if (attempt < 3) await new Promise((r) => setTimeout(r, 1000 * attempt))
}
console.error(`callback: failed (${lastError})`)
process.exit(1)
