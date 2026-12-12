import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useAuth } from '~/composables/useAuth'
import { API, clearCookies, httpError, stubNuxt, urlOf } from './helpers'

const admin = { id: 1, name: 'Ada', email: 'ada@example.com', role: 'admin', twoFactorEnabled: true }
const editor = { id: 2, name: 'Ed', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false }

describe('useAuth', () => {
  beforeEach(() => { clearCookies(); document.cookie = 'XSRF-TOKEN=t; path=/' })
  afterEach(() => clearCookies())

  it("login returns 'two-factor' when the API says twoFactorRequired", async () => {
    const { fetchMock } = stubNuxt(() => ({ user: admin, twoFactorRequired: true }))
    const auth = useAuth()

    await expect(auth.login('ada@example.com', 'secret-password', true)).resolves.toBe('two-factor')

    expect(urlOf(fetchMock.mock.calls[0]!)).toBe(`${API}/v1/auth/login`)
    expect(fetchMock.mock.calls[0]![1]).toMatchObject({ method: 'POST', body: { email: 'ada@example.com', password: 'secret-password', remember: true } })
    expect(auth.user.value).toEqual(admin)
    expect(auth.twoFactorPending.value).toBe(true)
  })

  it("login returns 'ok' without 2FA and sets the user", async () => {
    stubNuxt(() => ({ user: editor, twoFactorRequired: false }))
    const auth = useAuth()
    await expect(auth.login('ed@example.com', 'pw', false)).resolves.toBe('ok')
    expect(auth.user.value).toEqual(editor)
    expect(auth.isAdmin.value).toBe(false)
    expect(auth.twoFactorPending.value).toBe(false)
  })

  it('login propagates a 422 (wrong password) and leaves the user signed out', async () => {
    stubNuxt(() => { throw httpError(422, { errors: { email: ['These credentials do not match our records.'] } }) })
    const auth = useAuth()
    await expect(auth.login('x@example.com', 'bad', false)).rejects.toMatchObject({ status: 422 })
    expect(auth.user.value ?? null).toBeNull()
  })

  it('verifyTwoFactor posts the code and clears the pending flag', async () => {
    const { fetchMock } = stubNuxt((url) => (url.endsWith('/login') ? { user: admin, twoFactorRequired: true } : { user: admin }))
    const auth = useAuth()
    await auth.login('ada@example.com', 'pw', false)
    await auth.verifyTwoFactor('123 456')
    const call = fetchMock.mock.calls[1]!
    expect(urlOf(call)).toBe(`${API}/v1/auth/two-factor`)
    expect(call[1]).toMatchObject({ method: 'POST', body: { code: '123 456' } })
    expect(auth.twoFactorPending.value).toBe(false)
    expect(auth.isAdmin.value).toBe(true)
  })

  it('fetchMe sets the user, or null on 401 without redirecting', async () => {
    const ok = stubNuxt(() => admin)
    let auth = useAuth()
    await expect(auth.fetchMe()).resolves.toEqual(admin)
    expect(auth.user.value).toEqual(admin)

    const no = stubNuxt(() => { throw httpError(401) })
    auth = useAuth()
    await expect(auth.fetchMe()).resolves.toBeNull()
    expect(auth.user.value).toBeNull()
    expect(no.navigateTo).not.toHaveBeenCalled()
    expect(ok.navigateTo).not.toHaveBeenCalled()
  })

  it('fetchMe marks 2FA pending when enabled but not passed this session', async () => {
    stubNuxt(() => ({ ...admin, twoFactorPassed: false }))
    let auth = useAuth()
    await auth.fetchMe()
    expect(auth.twoFactorPending.value).toBe(true)

    stubNuxt(() => ({ ...admin, twoFactorPassed: true }))
    auth = useAuth()
    await auth.fetchMe()
    expect(auth.twoFactorPending.value).toBe(false)

    stubNuxt(() => ({ ...editor, twoFactorPassed: false }))
    auth = useAuth()
    await auth.fetchMe()
    expect(auth.twoFactorPending.value).toBe(false)
  })

  it('logout posts to /v1/auth/logout, clears the user and goes to /login', async () => {
    const { fetchMock, navigateTo } = stubNuxt((url) => (url.endsWith('/login') ? { user: editor, twoFactorRequired: false } : { ok: true }))
    const auth = useAuth()
    await auth.login('ed@example.com', 'pw', false)
    await auth.logout()
    expect(urlOf(fetchMock.mock.calls.at(-1)!)).toBe(`${API}/v1/auth/logout`)
    expect(auth.user.value).toBeNull()
    expect(navigateTo).toHaveBeenCalledWith('/login')
  })
})
