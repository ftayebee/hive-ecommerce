import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AUTH_USER_KEY, apiErrorMessage, useApi } from '~/composables/useApi'
import { API, clearCookies, httpError, stubNuxt, urlOf } from './helpers'

const CSRF = `${API}/sanctum/csrf-cookie`

describe('useApi', () => {
  beforeEach(() => clearCookies())
  afterEach(() => clearCookies())

  it('sends credentials, JSON accept and the X-XSRF-TOKEN header from the (decoded) XSRF-TOKEN cookie', async () => {
    document.cookie = 'XSRF-TOKEN=abc%3D%3D; path=/'
    const { fetchMock } = stubNuxt(() => ({ ok: true }))

    const res = await useApi().api<{ ok: boolean }>('/v1/forms', { method: 'POST', body: { a: 1 } })

    expect(res).toEqual({ ok: true })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [path, opts] = fetchMock.mock.calls[0]!
    expect(path).toBe('/v1/forms')
    expect(opts!.baseURL).toBe(API)
    expect(opts!.credentials).toBe('include')
    expect(opts!.method).toBe('POST')
    const headers = new Headers(opts!.headers)
    expect(headers.get('X-XSRF-TOKEN')).toBe('abc==')
    expect(headers.get('Accept')).toBe('application/json')
  })

  it('fetches /sanctum/csrf-cookie first when the cookie is missing', async () => {
    const { fetchMock } = stubNuxt((url) => {
      if (url === CSRF) document.cookie = 'XSRF-TOKEN=fresh; path=/'
      return {}
    })

    await useApi().api('/v1/auth/login', { method: 'POST', body: {} })

    expect(fetchMock.mock.calls.map(urlOf)).toEqual([CSRF, `${API}/v1/auth/login`])
    expect(fetchMock.mock.calls[0]![1]!.credentials).toBe('include')
    expect(new Headers(fetchMock.mock.calls[1]![1]!.headers).get('X-XSRF-TOKEN')).toBe('fresh')
  })

  it('does not fetch the csrf cookie when it is already present', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { fetchMock } = stubNuxt(() => ({}))
    await useApi().api('/v1/auth/me')
    expect(fetchMock.mock.calls.map(urlOf)).toEqual([`${API}/v1/auth/me`])
  })

  it('retries once after a 419 (refreshing the csrf cookie), then throws', async () => {
    document.cookie = 'XSRF-TOKEN=stale; path=/'
    const { fetchMock } = stubNuxt((url) => {
      if (url === CSRF) return {}
      throw httpError(419, { message: 'CSRF token mismatch.' })
    })

    await expect(useApi().api('/v1/forms', { method: 'POST' })).rejects.toMatchObject({ status: 419 })

    expect(fetchMock.mock.calls.map(urlOf)).toEqual([`${API}/v1/forms`, CSRF, `${API}/v1/forms`])
  })

  it('a 419 followed by success returns the retried response', async () => {
    document.cookie = 'XSRF-TOKEN=stale; path=/'
    let n = 0
    stubNuxt((url) => {
      if (url === CSRF) return {}
      if (n++ === 0) throw httpError(419)
      return { ok: 'second' }
    })
    await expect(useApi().api('/v1/forms', { method: 'POST' })).resolves.toEqual({ ok: 'second' })
  })

  it('on 401 clears the signed-in user and navigates to /login', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { navigateTo, states } = stubNuxt(() => { throw httpError(401, { message: 'Unauthenticated.' }) })
    const api = useApi()
    states[AUTH_USER_KEY]!.value = { id: 1 }

    await expect(api.api('/v1/dashboard')).rejects.toMatchObject({ status: 401 })

    expect(navigateTo).toHaveBeenCalledWith('/login')
    expect(states[AUTH_USER_KEY]!.value).toBeNull()
  })

  it('on 401 keeps the current in-app path as ?redirect', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    window.history.pushState({}, '', '/submissions?status=new')
    const { navigateTo } = stubNuxt(() => { throw httpError(401, { message: 'Unauthenticated.' }) })
    await expect(useApi().api('/v1/submissions')).rejects.toMatchObject({ status: 401 })
    expect(navigateTo).toHaveBeenCalledWith({ path: '/login', query: { redirect: '/submissions?status=new' } })
    window.history.pushState({}, '', '/')
  })

  it('on 401 account_deactivated goes to /login?reason=deactivated', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    window.history.pushState({}, '', '/forms')
    const { navigateTo } = stubNuxt(() => { throw httpError(401, { message: 'account_deactivated' }) })
    await expect(useApi().api('/v1/forms')).rejects.toMatchObject({ status: 401 })
    expect(navigateTo).toHaveBeenCalledWith({ path: '/login', query: { reason: 'deactivated' } })
    window.history.pushState({}, '', '/')
  })

  it('after account_deactivated, a later plain 401 (session already gone) still shows the deactivation notice', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    window.history.pushState({}, '', '/forms')
    let first = true
    const { navigateTo } = stubNuxt(() => {
      const msg = first ? 'account_deactivated' : 'Unauthenticated.'
      first = false
      throw httpError(401, { message: msg })
    })
    const { api } = useApi()
    await expect(api('/v1/forms')).rejects.toMatchObject({ status: 401 })
    await expect(api('/v1/deployments/current')).rejects.toMatchObject({ status: 401 })
    expect(navigateTo).toHaveBeenNthCalledWith(2, { path: '/login', query: { reason: 'deactivated' } })
    window.history.pushState({}, '', '/')
  })

  it('on 401 with authRedirect: false does not navigate', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { navigateTo } = stubNuxt(() => { throw httpError(401) })
    await expect(useApi().api('/v1/auth/me', { authRedirect: false })).rejects.toMatchObject({ status: 401 })
    expect(navigateTo).not.toHaveBeenCalled()
  })

  it('on 403 two_factor_required navigates to /two-factor', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { navigateTo } = stubNuxt(() => { throw httpError(403, { message: 'two_factor_required' }) })
    await expect(useApi().api('/v1/dashboard')).rejects.toMatchObject({ status: 403 })
    expect(navigateTo).toHaveBeenCalledWith('/two-factor')
  })

  it('on 403 two_factor_setup_required navigates to /account?setup2fa=1', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { navigateTo } = stubNuxt(() => { throw httpError(403, { message: 'two_factor_setup_required' }) })
    await expect(useApi().api('/v1/dashboard')).rejects.toMatchObject({ status: 403 })
    expect(navigateTo).toHaveBeenCalledWith('/account?setup2fa=1')
  })

  it('a plain 403 (editor on an admin route) just throws', async () => {
    document.cookie = 'XSRF-TOKEN=t; path=/'
    const { navigateTo } = stubNuxt(() => { throw httpError(403, { message: 'forbidden' }) })
    await expect(useApi().api('/v1/users')).rejects.toMatchObject({ status: 403 })
    expect(navigateTo).not.toHaveBeenCalled()
  })
})

describe('apiErrorMessage', () => {
  it('prefers the first field error, then message, then a fallback', () => {
    expect(apiErrorMessage(httpError(422, { message: 'x', errors: { email: ['These credentials do not match our records.'] } })))
      .toBe('These credentials do not match our records.')
    expect(apiErrorMessage(httpError(503, { message: 'Try later.' }))).toBe('Try later.')
    expect(apiErrorMessage(new Error('network'))).toBe('Something went wrong. Please try again.')
    expect(apiErrorMessage(httpError(429, {}))).toBe('Too many attempts. Please wait a minute and try again.')
  })
})
