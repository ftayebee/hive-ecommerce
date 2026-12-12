import { safeRedirect } from '~/utils/redirect'

/** useState key of the signed-in user: undefined = not loaded yet, null = signed out. */
export const AUTH_USER_KEY = 'auth:user'
/** Set by a 401 account_deactivated; later plain 401s (the API has already ended the session) keep the notice. */
export const DEACTIVATED_KEY = 'auth:deactivated'

type FetchOpts = NonNullable<Parameters<typeof $fetch>[1]>

export type ApiOptions = Omit<FetchOpts, 'baseURL' | 'credentials'> & {
  /** Set false where a 401 is an expected answer (e.g. the initial /v1/auth/me probe). */
  authRedirect?: boolean
}

type HttpError = { status?: number; statusCode?: number; data?: { message?: string; errors?: Record<string, string[] | string> }; response?: { status?: number } }

export function errorStatus(err: unknown): number | undefined {
  const e = err as HttpError | null
  return e?.response?.status ?? e?.status ?? e?.statusCode
}

/** A user-facing message for an API error: first field error, else message, else a generic line. */
export function apiErrorMessage(err: unknown, fallback = 'Something went wrong. Please try again.'): string {
  const e = err as HttpError | null
  const errors = e?.data?.errors
  if (errors) {
    const first = Object.values(errors)[0]
    const msg = Array.isArray(first) ? first[0] : first
    if (msg) return msg
  }
  if (errorStatus(err) === 429) return 'Too many attempts. Please wait a minute and try again.'
  const message = e?.data?.message
  if (message && !/^[a-z_]+$/.test(message)) return message // machine codes like "forbidden" are not shown
  return fallback
}

/** Field → message map from a Laravel 422 body. */
export function fieldErrors(err: unknown): Record<string, string> {
  const errors = (err as HttpError | null)?.data?.errors ?? {}
  return Object.fromEntries(Object.entries(errors).map(([k, v]) => [k, Array.isArray(v) ? v[0] ?? '' : v]))
}

/** Where a 401 sends the user: a deactivation notice, else back here after signing in again. */
export function loginTarget(code?: string, deactivated = false): string | { path: string; query: Record<string, string> } {
  if (deactivated || code === 'account_deactivated') return { path: '/login', query: { reason: 'deactivated' } }
  const here = typeof window === 'undefined' ? '' : `${window.location.pathname}${window.location.search}`
  const redirect = safeRedirect(here)
  return redirect === '/' ? '/login' : { path: '/login', query: { redirect } }
}

export function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  for (const part of document.cookie.split(';')) {
    const i = part.indexOf('=')
    if (i > -1 && part.slice(0, i).trim() === name) {
      const value = part.slice(i + 1).trim()
      try { return decodeURIComponent(value) } catch { return value }
    }
  }
  return null
}

/**
 * Sanctum SPA client: cookie session (credentials: 'include'), CSRF via the XSRF-TOKEN cookie
 * echoed in X-XSRF-TOKEN. Fetches the CSRF cookie when it is missing and retries once after a 419.
 * 401 → /login; 403 two_factor_required → /two-factor; 403 two_factor_setup_required → account setup.
 */
export function useApi() {
  const base = String(useRuntimeConfig().public.apiBase).replace(/\/+$/, '')
  const user = useState<unknown>(AUTH_USER_KEY, () => undefined)
  const deactivated = useState<boolean>(DEACTIVATED_KEY, () => false)

  async function csrfCookie() {
    await $fetch(`${base}/sanctum/csrf-cookie`, { credentials: 'include', headers: { Accept: 'application/json' } })
  }

  function send<T>(path: string, opts: Omit<ApiOptions, 'authRedirect'>): Promise<T> {
    const headers = new Headers(opts.headers as HeadersInit | undefined)
    headers.set('Accept', 'application/json')
    headers.set('X-Requested-With', 'XMLHttpRequest')
    const token = readCookie('XSRF-TOKEN')
    if (token) headers.set('X-XSRF-TOKEN', token)
    return $fetch<T>(path, { ...opts, baseURL: base, credentials: 'include', headers }) as Promise<T>
  }

  async function handle(err: unknown, authRedirect: boolean) {
    const status = errorStatus(err)
    if (status === 401) {
      user.value = null
      const code = (err as HttpError).data?.message
      if (code === 'account_deactivated') deactivated.value = true
      if (authRedirect) await navigateTo(loginTarget(code, deactivated.value))
    } else if (status === 403 && authRedirect) {
      const code = (err as HttpError).data?.message
      if (code === 'two_factor_required') await navigateTo('/two-factor')
      else if (code === 'two_factor_setup_required') await navigateTo('/account?setup2fa=1')
    }
  }

  async function api<T = unknown>(path: string, opts: ApiOptions = {}): Promise<T> {
    const { authRedirect = true, ...rest } = opts
    if (!readCookie('XSRF-TOKEN')) await csrfCookie()
    try {
      return await send<T>(path, rest)
    } catch (err) {
      if (errorStatus(err) !== 419) {
        await handle(err, authRedirect)
        throw err
      }
    }
    // 419: the CSRF token or session expired. Refresh the cookie and try exactly once more.
    await csrfCookie()
    try {
      return await send<T>(path, rest)
    } catch (err) {
      await handle(err, authRedirect)
      throw err
    }
  }

  return { api, apiBase: base }
}
