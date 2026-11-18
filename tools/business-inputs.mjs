// Lists every `businessInputs` note across service content (things Hive must confirm before launch).
// Usage: node tools/business-inputs.mjs   (requires a prior `npm install`)
import { build } from 'esbuild'
import { pathToFileURL } from 'node:url'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const out = join(mkdtempSync(join(tmpdir(), 'hive-')), 'bundle.mjs')
await build({ entryPoints: ['app/data/services/index.ts'], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error', loader: { '.json': 'json' } })
const { services } = await import(pathToFileURL(out).href)
let md = '# Business inputs required (generated)\n\n'
for (const s of services) {
  if (!s.businessInputs?.length) continue
  md += `## ${s.title} (/services/${s.category}/${s.slug}/)\n` + s.businessInputs.map(b => `- ${b}`).join('\n') + '\n\n'
}
writeFileSync('docs/BUSINESS-INPUTS.generated.md', md)
console.log('Wrote docs/BUSINESS-INPUTS.generated.md')
