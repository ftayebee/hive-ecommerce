// Screenshot tool (Playwright + system Edge, WebGL enabled).
// Usage: node tools/shoot.mjs <outDir> <name>=<url> [<name>=<url> ...]
//   env: SHOOT_WAIT=ms (default 7000), SHOOT_FULL=1 for full-page, SHOOT_SCROLL=px list "0,1200,2400"
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const [outDir, ...pairs] = process.argv.slice(2)
if (!outDir || !pairs.length) { console.error('usage: node tools/shoot.mjs <outDir> name=url ...'); process.exit(1) }
mkdirSync(outDir, { recursive: true })
const wait = Number(process.env.SHOOT_WAIT || 7000)
const scrolls = (process.env.SHOOT_SCROLL || '0').split(',').map(Number)
const viewports = [
  { tag: 'desktop', width: 1440, height: 900, mobile: false },
  { tag: 'mobile', width: 390, height: 844, mobile: true },
]
if (process.env.SHOOT_TABLET) viewports.splice(1, 0, { tag: 'tablet', width: 820, height: 1180, mobile: true })

const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'],
})
for (const pair of pairs) {
  const i = pair.indexOf('=')
  const name = pair.slice(0, i), url = pair.slice(i + 1)
  for (const vp of viewports) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
      userAgent: vp.mobile ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' : undefined,
      reducedMotion: process.env.SHOOT_REDUCED ? 'reduce' : 'no-preference',
    })
    const page = await ctx.newPage()
    if (!process.env.SHOOT_NOGL) await page.addInitScript(() => { window.__hiveForceGL = true })
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
      await page.waitForTimeout(wait)
      if (process.env.SHOOT_CLICK) { try { await page.getByText(process.env.SHOOT_CLICK, { exact: false }).first().click({ timeout: 4000 }); await page.waitForTimeout(5000) } catch {} }
      for (const y of scrolls) {
        if (y) {
          await page.mouse.move(vp.width / 2, vp.height / 2)
          await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), y)
          await page.mouse.wheel(0, 1)
          await page.waitForTimeout(1800)
        }
        const file = join(outDir, `${name}-${vp.tag}${y ? `-${y}` : ''}.jpg`)
        await page.screenshot({ path: file, type: 'jpeg', quality: 72, fullPage: !!process.env.SHOOT_FULL })
        console.log('saved', file)
      }
    } catch (e) {
      console.log('FAILED', name, vp.tag, e.message.split('\n')[0])
    }
    if (errors.length) console.log('pageerrors', name, vp.tag, errors.slice(0, 2).join(' | ').slice(0, 200))
    await ctx.close()
  }
}
await browser.close()
