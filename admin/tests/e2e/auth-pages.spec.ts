import { expect, test, type Route } from '@playwright/test'

function json(route: Route, status: number, body: unknown) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
}

test('invite link: "Set your password", 12-char minimum enforced before calling the API', async ({ page }) => {
  const resets: unknown[] = []
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/auth/me', (r) => json(r, 401, { message: 'Unauthenticated.' }))
  await page.route('**/v1/auth/reset-password', (r) => {
    resets.push(JSON.parse(r.request().postData()!))
    return json(r, 200, { ok: true })
  })

  await page.goto('/reset-password?token=tok123&email=new%40example.com&invite=1')
  await expect(page.getByRole('heading', { name: 'Set your password' })).toBeVisible()

  await page.getByLabel('Password', { exact: true }).fill('short-pass1')
  await page.getByLabel('Confirm password').fill('short-pass1')
  await page.getByRole('button', { name: 'Set password' }).click()
  await expect(page.getByRole('alert')).toHaveText('Use at least 12 characters.')
  expect(resets).toHaveLength(0)

  await page.getByLabel('Password', { exact: true }).fill('long-enough-pass')
  await page.getByLabel('Confirm password').fill('long-enough-pass')
  await page.getByRole('button', { name: 'Set password' }).click()
  await expect(page).toHaveURL(/\/login\?reset=1$/)
  await expect(page.getByText('Your password is set.')).toBeVisible()
  expect(resets).toEqual([{ token: 'tok123', email: 'new@example.com', password: 'long-enough-pass', password_confirmation: 'long-enough-pass' }])
})

test('plain reset link uses "Choose a new password"', async ({ page }) => {
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/auth/me', (r) => json(r, 401, { message: 'Unauthenticated.' }))
  await page.goto('/reset-password?token=t&email=a%40example.com')
  await expect(page.getByRole('heading', { name: 'Choose a new password' })).toBeVisible()
})

test('an admin without 2FA is sent to account setup and the shell does not poll', async ({ page }) => {
  const calls: string[] = []
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/**', (route) => {
    const path = new URL(route.request().url()).pathname
    calls.push(path)
    if (path === '/v1/auth/me') return json(route, 200, { id: 1, name: 'Ada', email: 'ada@example.com', role: 'admin', twoFactorEnabled: false })
    if (path === '/v1/me/two-factor') return json(route, 200, { secret: 'ABCDEF', otpauthUrl: 'otpauth://x', qrSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>' })
    return json(route, 403, { message: 'two_factor_setup_required' })
  })

  await page.goto('/')
  await expect(page).toHaveURL(/\/account\?setup2fa=1$/)
  await expect(page.getByText('Administrators must turn on two-factor authentication')).toBeVisible()
  await page.getByRole('button', { name: 'Set up two-factor' }).click()
  await expect(page.getByText('ABCDEF')).toBeVisible()
  await expect(page.getByAltText('QR code for your authenticator app')).toBeVisible()
  expect(calls).not.toContain('/v1/deployments/current')
  expect(calls).not.toContain('/v1/me/sessions')
})

test.describe('hive backdrop with motion allowed', () => {
  test.use({ reducedMotion: 'no-preference' })
  test('the backdrop (canvas, or the poster without WebGL) never blocks the form', async ({ page }) => {
    await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
    await page.route('**/v1/auth/me', (r) => json(r, 401, { message: 'Unauthenticated.' }))
    await page.goto('/login')
    await expect(page.locator('canvas, img[src="/hive-poster.svg"]').first()).toBeAttached()
    await page.getByLabel('Email').fill('a@example.com')
    await expect(page.getByLabel('Email')).toHaveValue('a@example.com')
  })
})

test.describe('hive backdrop with reduced motion', () => {
  test('under prefers-reduced-motion the login backdrop is the static poster, not a canvas', async ({ page }) => {
    await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
    await page.route('**/v1/auth/me', (r) => json(r, 401, { message: 'Unauthenticated.' }))
    await page.goto('/login')
    await expect(page.locator('img[src="/hive-poster.svg"]')).toHaveCount(1)
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible()
  })
})

test('a deactivated account mid-session lands on /login with a visible notice', async ({ page }) => {
  let deactivated = false
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/**', (r) => {
    const path = new URL(r.request().url()).pathname
    if (deactivated) return json(r, 401, { message: path === '/v1/auth/me' ? 'Unauthenticated.' : 'account_deactivated' })
    if (path === '/v1/auth/me') return json(r, 200, { id: 2, name: 'Ed', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false, twoFactorPassed: false })
    if (path === '/v1/deployments/current') return json(r, 200, null)
    if (path === '/v1/dashboard') return json(r, 200, { leads: { thisWeek: 0, lastWeek: 0, daily: [] }, latestSubmissions: [], pendingDrafts: 0, lastDeployment: null })
    if (path === '/v1/drafts') return json(r, 200, [])
    if (path === '/v1/forms') return json(r, 200, [])
    return json(r, 404, {})
  })
  const pill = page.waitForResponse((r) => r.url().endsWith('/v1/deployments/current'))
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  await pill
  // let the dashboard's own requests finish first, or they would be the ones that get the 401
  await expect(page.getByText('Nothing waiting to be published.')).toBeVisible()
  await expect(page.getByText('No leads yet')).toBeVisible()
  deactivated = true
  await page.getByRole('link', { name: 'Forms' }).click()
  await expect(page).toHaveURL(/\/login\?reason=deactivated$/)
  await expect(page.getByText('Your account has been deactivated.')).toBeVisible()
})

test('a 401 on a protected page keeps the path as ?redirect', async ({ page }) => {
  let expired = false
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/**', (r) => {
    const path = new URL(r.request().url()).pathname
    if (expired) return json(r, 401, { message: 'Unauthenticated.' })
    if (path === '/v1/auth/me') return json(r, 200, { id: 2, name: 'Ed', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false, twoFactorPassed: false })
    if (path === '/v1/deployments/current') return json(r, 200, null)
    if (path === '/v1/forms') { expired = true; return json(r, 200, []) }
    return json(r, 404, {})
  })
  await page.goto('/forms')
  await expect(page.getByRole('heading', { name: 'Forms' })).toBeVisible()
  await page.getByRole('button', { name: 'New form' }).click()
  await page.getByLabel('Form title').fill('Webinar')
  await page.getByLabel('Key').fill('webinar')
  await page.getByRole('button', { name: 'Create form' }).click()
  await expect(page).toHaveURL(/\/login\?redirect=(%2F|\/)forms$/)
})
