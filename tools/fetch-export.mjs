// Prebuild: pull the published site export from the API into app/data/generated/site-export.json.
// Without HIVE_API_URL + HIVE_EXPORT_TOKEN the committed file is used. Writes UTF-8 without BOM.
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = process.env.HIVE_EXPORT_OUT || join(root, 'app/data/generated/site-export.json')
const base = process.env.HIVE_API_URL
const token = process.env.HIVE_EXPORT_TOKEN

const fail = (msg) => { console.error(`fetch-export: ${msg}`); process.exit(1) }

if (!base || !token) {
  console.log('Using committed site-export.json')
  process.exit(0)
}

let res
try {
  res = await fetch(`${base.replace(/\/+$/, '')}/v1/export`, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' } })
} catch (e) {
  fail(`request failed: ${e.message}`)
}
if (!res.ok) fail(`export request returned HTTP ${res.status}`)

let data
try { data = JSON.parse(await res.text()) } catch { fail(`export response was not valid JSON (HTTP ${res.status})`) }
if (!data || data.schema !== 1) fail(`unsupported export schema ${JSON.stringify(data?.schema)} (expected 1)`)
if (!data.forms || typeof data.forms !== 'object' || Array.isArray(data.forms)) fail('export has no forms object')

mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, JSON.stringify(data, null, 2) + '\n', { encoding: 'utf8' })
console.log(`Wrote ${out} (${Object.keys(data.forms).length} forms)`)
