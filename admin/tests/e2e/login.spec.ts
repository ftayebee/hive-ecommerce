import { expect, test, type Page, type Route } from '@playwright/test'

// The API is mocked with page.route; no backend runs. The e2e build points
// NUXT_PUBLIC_API_BASE at this same origin (see playwright.config.ts).

const editor = { id: 2, name: 'Ed Itor', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false }
const admin = { id: 1, name: 'Ada Min', email: 'ada@example.com', role: 'admin', twoFactorEnabled: true }

function json(route: Route, status: number, body: unknown) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
}

/** Mocks the auth API. `accounts` maps email to [password, user]. */
async function mockApi(page: Page, accounts: Record<string, [string, typeof editor]>) {
  let me: typeof editor | null = null
  let pending = false

  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/**', async (route) => {
    const req = route.request()
    const path = new URL(req.url()).pathname
    const body = req.postData() ? JSON.parse(req.postData()!) : {}

    if (path === '/v1/auth/me') return me ? json(route, 200, { ...me, twoFactorPassed: me.twoFactorEnabled && !pending }) : json(route, 401, { message: 'Unauthenticated.' })
    if (path === '/v1/auth/login') {
      const acct = accounts[body.email]
      if (!acct || acct[0] !== body.password) {
        return json(route, 422, { message: 'These credentials do not match our records.', errors: { email: ['These credentials do not match our records.'] } })
      }
      me = acct[1]
      pending = acct[1].twoFactorEnabled
      return json(route, 200, { user: me, twoFactorRequired: pending })
    }
    if (path === '/v1/auth/two-factor') {
      if (body.code !== '123456') return json(route, 422, { message: 'The code is invalid.', errors: { code: ['The code is invalid.'] } })
      pending = false
      return json(route, 200, { user: me })
    }
    if (!me) return json(route, 401, { message: 'Unauthenticated.' })
    if (pending) return json(route, 403, { message: 'two_factor_required' })
    if (path === '/v1/deployments/current') return json(route, 200, null)
    return json(route, 404, { message: 'Not found (unmocked).' })
  })
}

async function signIn(page: Page, email: string, password: string) {
  await page.goto('/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test('wrong password shows the API error', async ({ page }) => {
  await mockApi(page, { 'ed@example.com': ['correct-horse-battery', editor] })
  await signIn(page, 'ed@example.com', 'wrong-password')
  await expect(page.getByRole('alert')).toHaveText('These credentials do not match our records.')
  await expect(page).toHaveURL(/\/login$/)
})

test('successful login lands on the dashboard', async ({ page }) => {
  await mockApi(page, { 'ed@example.com': ['correct-horse-battery', editor] })
  await signIn(page, 'ed@example.com', 'correct-horse-battery')
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  await expect(page.getByText('Live', { exact: true })).toBeVisible()
  // editors do not see admin-only items
  await expect(page.getByRole('link', { name: 'Users' })).toHaveCount(0)
})

test('a 2FA user is sent to /two-factor and a valid code lands on the dashboard', async ({ page }) => {
  await mockApi(page, { 'ada@example.com': ['correct-horse-battery', admin] })
  await signIn(page, 'ada@example.com', 'correct-horse-battery')
  await expect(page).toHaveURL(/\/two-factor$/)

  await page.getByLabel('Authentication code').fill('000000')
  await page.getByRole('button', { name: 'Verify' }).click()
  await expect(page.getByRole('alert')).toHaveText('The code is invalid.')

  await page.getByLabel('Authentication code').fill('123456')
  await page.getByRole('button', { name: 'Verify' }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.getByRole('link', { name: 'Users' })).toBeVisible()
})

test('an unauthenticated visit to a protected page redirects to /login', async ({ page }) => {
  await mockApi(page, {})
  await page.goto('/account')
  await expect(page).toHaveURL(/\/login(\?|$)/)
})

test('reloading while 2FA is pending goes straight to /two-factor', async ({ page }) => {
  await mockApi(page, { 'ada@example.com': ['correct-horse-battery', admin] })
  await signIn(page, 'ada@example.com', 'correct-horse-battery')
  await expect(page).toHaveURL(/\/two-factor$/)

  const protectedCalls: string[] = []
  page.on('request', (r) => { if (/\/v1\/(dashboard|drafts|deployments)/.test(r.url())) protectedCalls.push(r.url()) })
  await page.goto('/')
  await expect(page).toHaveURL(/\/two-factor$/)
  await expect(page.getByLabel('Authentication code')).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0)
  expect(protectedCalls).toEqual([])
})
