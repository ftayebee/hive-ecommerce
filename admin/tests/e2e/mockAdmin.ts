import type { Page, Request, Route } from '@playwright/test'

// Shared API mock for the signed-in admin screens: /v1/auth/me answers with `user`, every other
// /v1 call goes to `handler` (return undefined to fall through to a 404). Requests are recorded.

export const editor = { id: 2, name: 'Ed Itor', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false, twoFactorPassed: false }
export const admin = { id: 1, name: 'Ada Min', email: 'ada@example.com', role: 'admin', twoFactorEnabled: true, twoFactorPassed: true }

export type Call = { method: string; path: string; query: URLSearchParams; body: any }
export type Handler = (call: Call, route: Route) => unknown | Promise<unknown>

export function json(route: Route, status: number, body: unknown) {
  return route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
}

export async function mockSignedIn(page: Page, user: typeof editor, handler: Handler) {
  const calls: Call[] = []
  await page.route('**/sanctum/csrf-cookie', (r) => r.fulfill({ status: 204 }))
  await page.route('**/v1/**', async (route) => {
    const req: Request = route.request()
    const url = new URL(req.url())
    let body: any = null
    try { body = req.postData() ? JSON.parse(req.postData()!) : null } catch { body = req.postData() }
    const call: Call = { method: req.method(), path: url.pathname, query: url.searchParams, body }
    calls.push(call)
    if (call.path === '/v1/auth/me') return json(route, 200, user)
    if (call.path === '/v1/deployments/current') return json(route, 200, null)
    const out = await handler(call, route)
    if (out === 'handled') return
    if (out === undefined) return json(route, 404, { message: `Not found (unmocked ${call.method} ${call.path}).` })
    return json(route, 200, out)
  })
  return calls
}
