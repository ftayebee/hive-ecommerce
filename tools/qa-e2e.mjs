// End-to-end QA against the static build (http://127.0.0.1:8790) using system Edge.
// Usage: node tools/qa-e2e.mjs   (needs the PHP preview server + optional mock webhook on :8791)
import { chromium } from 'playwright-core'

const B = 'http://127.0.0.1:8790'
const results = []
const ok = (name, pass, info = '') => { results.push({ name, pass, info }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${info ? `  (${info})` : ''}`) }
const browser = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })

async function page(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: !!opts.mobile, hasTouch: !!opts.mobile, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' })
  const p = await ctx.newPage()
  if (!opts.noGL) await p.addInitScript(() => { window.__hiveForceGL = true })
  p.errors = []
  p.ready = async () => { await p.waitForFunction(() => !!document.querySelector('#__nuxt')?.__vue_app__, null, { timeout: 15000 }); await p.waitForTimeout(400) }
  p.on('pageerror', e => p.errors.push(e.message))
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) p.errors.push(m.text()) })
  return p
}

// 1. Home renders + WebGL stage boots, no errors (desktop + mobile)
for (const mobile of [false, true]) {
  const p = await page({ mobile })
  await p.goto(B + '/', { waitUntil: 'load' })
  await p.mouse.move(200, 200)
  const booted = await p.waitForFunction(() => document.documentElement.classList.contains('has-stage'), null, { timeout: 15000 }).then(() => true).catch(() => false)
  ok(`home ${mobile ? 'mobile' : 'desktop'}: WebGL stage boots`, booted)
  await p.waitForTimeout(800)
  ok(`home ${mobile ? 'mobile' : 'desktop'}: no console errors`, p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
  await p.context().close()
}

// 2. Menu open/close + navigation with membrane transition
{
  const p = await page()
  await p.goto(B + '/', { waitUntil: 'load' })
  await p.click('button[aria-controls="site-menu"]')
  await p.waitForTimeout(900)
  ok('menu opens', await p.getAttribute('#site-menu', 'aria-hidden') === 'false')
  await p.keyboard.press('Escape')
  await p.waitForTimeout(600)
  ok('menu closes on Escape', await p.getAttribute('#site-menu', 'aria-hidden') === 'true')
  await p.click('button[aria-controls="site-menu"]')
  await p.waitForTimeout(900)
  await p.click('#site-menu a[href="/work/"]')
  await p.waitForURL('**/work/', { timeout: 8000 })
  await p.waitForTimeout(1800)
  const h1 = await p.locator('h1').first().getAttribute('aria-label')
  ok('menu navigation + transition completes', /Creative that/i.test(h1 || ''), h1 || 'no h1')
  // client-side nav to a service page loads payload, not the full data chunk
  const reqs = []
  p.on('request', r => reqs.push(r.url()))
  await p.goto(B + '/services/', { waitUntil: 'load' })
  await p.click('main a[href="/services/amazon/ppc-management/"]')
  await p.waitForURL('**/ppc-management/', { timeout: 8000 })
  await p.waitForTimeout(1600)
  ok('service page via client nav', /PPC/i.test(await p.locator('h1').first().getAttribute('aria-label') || ''))
  ok('service content via payload JSON', reqs.some(u => u.includes('/_payload.json')))
  ok('navigation pages: no console errors', p.errors.length === 0, p.errors.slice(0, 2).join(' | '))
  await p.context().close()
}

// 3. Work filter + services search
{
  const p = await page()
  await p.goto(B + '/work/', { waitUntil: 'load' }); await p.ready()
  const before = await p.locator('main a[data-cursor="View"]').count()
  await p.click('main button:has-text("Storefronts")')
  await p.waitForTimeout(1200)
  const after = await p.locator('main a[data-cursor="View"]').count()
  ok('work filter narrows list', after > 0 && after < before, `${before} → ${after}`)
  await p.goto(B + '/services/', { waitUntil: 'load' }); await p.ready()
  await p.fill('input[type=search]', 'reimbursement')
  await p.waitForTimeout(300)
  const txt = await p.locator('[aria-live="polite"]').first().textContent()
  ok('services search filters', /^\s*[1-3] services/.test(txt || ''), txt?.trim())
  await p.context().close()
}

// 4. Growth audit form: validation → step 2 → submit → thank-you
{
  const p = await page()
  await p.goto(B + '/growth-audit/', { waitUntil: 'load' }); await p.ready()
  await p.click('form[aria-labelledby="audit-form-title"] button[type=submit]')
  await p.waitForTimeout(300)
  const errs = await p.locator('form [role=alert]').count()
  ok('audit form: empty submit shows errors', errs >= 4, `${errs} errors`)
  await p.fill('input[name=name]', 'QA Tester')
  await p.fill('input[name=email]', 'qa@example.com')
  await p.fill('input[name=store]', 'example-brand.com')
  await p.selectOption('select[name=marketplace]', 'Amazon')
  await p.waitForTimeout(3200) // human-speed (server rejects < 3s)
  const step1 = p.locator('form[aria-labelledby="audit-form-title"] fieldset:visible button[type=submit]')
  await step1.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await step1.click()
  await p.waitForTimeout(800)
  ok('audit form: step 2 reached', await p.locator('input[name=consent]').isVisible())
  await p.check('input[name=consent]')
  const step2 = p.locator('form[aria-labelledby="audit-form-title"] fieldset:visible button[type=submit]')
  await step2.scrollIntoViewIfNeeded(); await p.waitForTimeout(600); await step2.click()
  const reached = await p.waitForURL('**/growth-audit/thank-you/', { timeout: 10000 }).then(() => true).catch(() => false)
  ok('audit form: submits and redirects to thank-you', reached, reached ? '' : (await p.locator('[role=alert]').allTextContents()).join(' | '))
  await p.context().close()
}

// 5. Contact form validation (message too short)
{
  const p = await page()
  await p.goto(B + '/contact/', { waitUntil: 'load' }); await p.ready()
  await p.fill('input[name=name]', 'QA')
  await p.fill('input[name=email]', 'not-an-email')
  await p.fill('textarea[name=message]', 'hi')
  await p.click('form button[type=submit]')
  await p.waitForTimeout(300)
  const alerts = (await p.locator('form [role=alert]').allTextContents()).join(' | ')
  ok('contact form: client validation', /valid email/i.test(alerts) && /more detail/i.test(alerts) && /confirm/i.test(alerts), alerts.slice(0, 120))
  await p.context().close()
}

// 6. Reduced motion + no-WebGL fallback
{
  const p = await page({ reduced: true })
  await p.goto(B + '/', { waitUntil: 'load' })
  await p.waitForTimeout(1500)
  const hasMotion = await p.evaluate(() => document.documentElement.classList.contains('js-motion'))
  ok('reduced motion: no animated initial states', !hasMotion)
  await p.context().close()
  // software / no-GPU browser: stage must not boot
  const sw = await chromium.launch({ channel: 'msedge', args: ['--disable-gpu'] })
  const q = await (await sw.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
  await q.goto(B + '/', { waitUntil: 'load' })
  await q.mouse.move(100, 100)
  await q.waitForTimeout(4500)
  const st = await q.evaluate(() => ({ stage: document.documentElement.classList.contains('has-stage'), poster: getComputedStyle(document.querySelector('.hero-poster')).opacity, inkBg: getComputedStyle(document.querySelector('.chapter-ink'), '::before').backgroundColor }))
  ok('software-GL fallback keeps poster + ink chapters', !st.stage && st.poster === '1' && st.inkBg === 'rgb(15, 18, 16)', JSON.stringify(st))
  await sw.close()
}

// 7. Crawl every internal link: status + one h1 + canonical
{
  const seen = new Set(['/']), queue = ['/'], bad = []
  let pages = 0
  while (queue.length) {
    const u = queue.shift()
    const res = await fetch(B + u)
    const html = await res.text()
    pages++
    if (res.status !== 200) bad.push(`${u} ${res.status}`)
    const h1 = (html.match(/<h1[\s>]/g) || []).length
    if (h1 !== 1) bad.push(`${u} h1=${h1}`)
    if (!html.includes(`rel="canonical" href="https://hiveecommerce.com${u}"`)) bad.push(`${u} canonical`)
    for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
      const h = m[1]
      if (/\.(png|svg|webp|jpg|xml|txt|json|woff2|ico|css|js)$/.test(h) || h.startsWith('/_nuxt') || h.startsWith('/api') || seen.has(h)) continue
      seen.add(h); queue.push(h)
    }
  }
  ok(`crawl: ${pages} pages, all 200 with one h1 + canonical`, bad.length === 0, bad.slice(0, 5).join(', '))
}

await browser.close()
const failed = results.filter(r => !r.pass)
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
