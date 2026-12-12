import { ref, type Ref } from 'vue'
import { vi } from 'vitest'

export const API = 'https://api.test'

/** An ofetch-like error: what $fetch rejects with for a non-2xx response. */
export function httpError(status: number, data: unknown = {}) {
  return Object.assign(new Error(`HTTP ${status}`), { status, statusCode: status, data, response: { status } })
}

export function clearCookies() {
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0]?.trim()
    if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  }
}

/** Stubs the Nuxt auto-imports the composables use. Returns the mocks. */
export function stubNuxt(fetchImpl: (url: string, opts?: Record<string, any>) => unknown) {
  const states: Record<string, Ref<unknown>> = {}
  const fetchMock = vi.fn(async (url: string, opts?: Record<string, any>) => fetchImpl(url, opts))
  const navigateTo = vi.fn()
  vi.stubGlobal('$fetch', fetchMock)
  vi.stubGlobal('navigateTo', navigateTo)
  vi.stubGlobal('useRuntimeConfig', () => ({ public: { apiBase: `${API}/` } }))
  vi.stubGlobal('useState', (key: string, init?: () => unknown) => (states[key] ??= ref(init ? init() : undefined)))
  return { fetchMock, navigateTo, states }
}

/** The full URL a $fetch call targeted (baseURL + path). */
export function urlOf(call: unknown[]): string {
  const [url, opts] = call as [string, { baseURL?: string } | undefined]
  return opts?.baseURL ? `${opts.baseURL}${url}` : url
}
