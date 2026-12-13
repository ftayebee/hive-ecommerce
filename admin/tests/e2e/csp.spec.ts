import { expect, test, type Page } from '@playwright/test'
import { editor, json, mockSignedIn } from './mockAdmin'

// serve.mjs sends the Content-Security-Policy from the generated .htaccess (with the inline
// script hashes added by scripts/csp-hashes.mjs), so these pages run under the production policy.

async function recordViolations(page: Page) {
  const seen: string[] = []
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) seen.push(m.text()) })
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      ;(window as any).__csp = [...((window as any).__csp ?? []), `${e.violatedDirective} ${e.blockedURI}`]
    })
  })
  return async () => [...seen, ...((await page.evaluate(() => (window as any).__csp ?? [])) as string[])]
}

test('the served policy is the .htaccess one, with hashes for the inline scripts', async ({ request }) => {
  const csp = (await request.get('/login')).headers()['content-security-policy'] ?? ''
  expect(csp).toMatch(/script-src 'self'( 'sha256-[A-Za-z0-9+/=]+')+;/)
  expect(csp).toContain("connect-src 'self' https://api.hiveecommerce.com")
  expect(csp).toContain("frame-ancestors 'none'")
  expect(csp).not.toContain('unsafe-eval')
})

test.describe('with motion', () => {
  test.use({ reducedMotion: 'no-preference' })
  test('login (WebGL backdrop) runs without CSP violations', async ({ page }) => {
    const violations = await recordViolations(page)
    await page.route('**/v1/**', (r) => json(r, 401, { message: 'Unauthenticated.' }))
    await page.goto('/login')
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible()
    await expect(page.locator('canvas, img[src="/hive-poster.svg"]').first()).toBeAttached()
    await page.waitForTimeout(500)
    expect(await violations()).toEqual([])
  })
})

test('dashboard chart and the 2FA QR code (data: image) run without CSP violations', async ({ page }) => {
  const violations = await recordViolations(page)
  await mockSignedIn(page, editor, (c) => {
    if (c.path === '/v1/dashboard') return { leads: { thisWeek: 1, lastWeek: 0, daily: [{ date: '2026-12-01', count: 1 }] }, latestSubmissions: [], pendingDrafts: 0, lastDeployment: null }
    if (c.path === '/v1/drafts') return []
    if (c.path === '/v1/me/sessions') return []
    if (c.path === '/v1/me/two-factor') return { secret: 'ABCDEF', otpauthUrl: 'otpauth://x', qrSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>' }
    return undefined
  })
  await page.goto('/')
  await expect(page.getByRole('img', { name: /Leads per day/ })).toBeVisible()
  await page.goto('/account')
  await page.getByRole('button', { name: 'Set up two-factor' }).click()
  const qr = page.getByAltText('QR code for your authenticator app')
  await expect(qr).toBeVisible()
  expect(await qr.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  expect(await violations()).toEqual([])
})
