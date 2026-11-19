// Contact sheet: node tools/sheet.mjs <out.jpg> <cols> <img...>
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
const [out, cols, ...files] = process.argv.slice(2)
const imgs = files.map(f => `<figure><img src="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"><figcaption>${f.split(/[\/]/).pop()}</figcaption></figure>`).join('')
const html = `<html><body style="margin:0;background:#222;font:12px sans-serif;color:#fff"><div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px">${imgs}</div><style>img{width:100%;display:block}figure{margin:0}</style></body></html>`
const b = await chromium.launch({ channel: 'msedge' }); const p = await b.newPage({ viewport: { width: 1600, height: 900 } })
await p.setContent(html); await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 70 }); await b.close()
