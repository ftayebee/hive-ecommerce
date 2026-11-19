// Renders the hero organism poster from the live WebGL stage (transparent PNG → WebP).
// Requires the static build served at http://127.0.0.1:8790 (see README).
// Usage: node tools/make-poster.mjs
import { chromium } from 'playwright-core'
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1 })
await page.addInitScript(() => { window.__hiveForceGL = true })
await page.goto('http://127.0.0.1:8790/', { waitUntil: 'load' })
await page.mouse.move(10, 10) // triggers stage boot
await page.waitForFunction(() => window.__hiveStage?.cur, null, { timeout: 30000 })
await page.waitForTimeout(1500)
await page.evaluate(() => {
  const st = window.__hiveStage
  const s = JSON.parse(JSON.stringify(st.cur))
  Object.assign(s.o, { x: 0, y: 0, s: 1.22, amp: 0.32, a: 1 }); s.p.a = 0; s.g.a = 0; s.ink = 0
  st.setTarget(s); st.cur = JSON.parse(JSON.stringify(s)); st.frameHooks.clear()
  document.querySelectorAll('header, main, footer, nav, img.hero-poster').forEach(el => (el.style.visibility = 'hidden'))
  document.documentElement.style.background = 'transparent'
  document.querySelectorAll('div.fixed.inset-0').forEach(el => (el.style.background = 'transparent'))
  document.querySelectorAll('.grain').forEach(el => el.classList.remove('grain'))
  document.querySelectorAll('div[aria-hidden="true"].pointer-events-none.fixed').forEach(el => { if (getComputedStyle(el).zIndex === '80') el.style.display = 'none' })
  document.body.classList.remove('grain')
})
await page.mouse.move(999, 999)
await page.waitForTimeout(1200)
const png = await page.screenshot({ omitBackground: true, type: 'png' })
await browser.close()
await sharp(png).webp({ quality: 82, alphaQuality: 90 }).resize(900, 900).toFile('public/organism-poster.webp')
writeFileSync('qa/organism-poster.png', png)
console.log('public/organism-poster.webp written')
