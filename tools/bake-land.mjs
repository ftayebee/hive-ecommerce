// Bakes hexagon-dot land positions for the globe chapter.
// Source: three-globe example water mask (derived from NASA Blue Marble, public domain).
// Output: public/data/land.json → { step, pts: [lat*10, lon*10, ...] } (Int16-friendly)
// Usage: node tools/bake-land.mjs
import { chromium } from 'playwright-core'
import { mkdirSync, writeFileSync } from 'node:fs'

const STEP = 1.5
const browser = await chromium.launch({ channel: 'msedge' })
const page = await browser.newPage()
await page.goto('about:blank')
const pts = await page.evaluate(async (step) => {
  const img = new Image(); img.crossOrigin = 'anonymous'
  img.src = 'https://unpkg.com/three-globe@2.31.0/example/img/earth-water.png'
  await img.decode()
  const W = 720, H = 360, c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, W, H)
  const d = g.getImageData(0, 0, W, H).data
  let dark = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 128) dark++
  const landIsDark = dark / (W * H) < 0.5
  const isLand = (lat, lon) => { const x = Math.floor(((lon + 180) / 360) * W) % W, y = Math.min(H - 1, Math.floor(((90 - lat) / 180) * H)); const v = d[(y * W + x) * 4]; return landIsDark ? v < 128 : v >= 128 }
  const out = []
  for (let lat = -58; lat <= 78; lat += step) {
    const n = Math.max(1, Math.round(360 * Math.cos(lat * Math.PI / 180) / step))
    for (let k = 0; k < n; k++) { const lon = -180 + (k / n) * 360; if (isLand(lat, lon)) out.push(Math.round(lat * 10), Math.round(lon * 10)) }
  }
  return out
}, STEP)
await browser.close()
mkdirSync('public/data', { recursive: true })
writeFileSync('public/data/land.json', JSON.stringify({ step: STEP, pts }))
console.log(`land points: ${pts.length / 2}`)
