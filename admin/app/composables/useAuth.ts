import { computed, type ComputedRef, type Ref } from 'vue'
import { AUTH_USER_KEY, DEACTIVATED_KEY, errorStatus, useApi } from './useApi'

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor'
  twoFactorEnabled: boolean
  /** From /v1/auth/me only: this session has passed the TOTP step. */
  twoFactorPassed?: boolean
}

export interface Auth {
  /** undefined until the first /v1/auth/me probe, then the user or null. */
  user: Ref<User | null | undefined>
  /** Signed in with a password but the TOTP step is still outstanding. */
  twoFactorPending: Ref<boolean>
  isAdmin: ComputedRef<boolean>
  /** An admin without 2FA must set it up before anything else works. */
  needsTwoFactorSetup: ComputedRef<boolean>
  login(email: string, password: string, remember: boolean): Promise<'ok' | 'two-factor'>
  verifyTwoFactor(code: string): Promise<void>
  fetchMe(): Promise<User | null>
  logout(): Promise<void>
}

export function useAuth(): Auth {
  const user = useState<User | null | undefined>(AUTH_USER_KEY, () => undefined)
  const twoFactorPending = useState<boolean>('auth:2fa-pending', () => false)
  const { api } = useApi()

  const isAdmin = computed(() => user.value?.role === 'admin')
  const needsTwoFactorSetup = computed(() => !!user.value && user.value.role === 'admin' && !user.value.twoFactorEnabled)

  async function login(email: string, password: string, remember: boolean) {
    const res = await api<{ user: User; twoFactorRequired: boolean }>('/v1/auth/login', {
      method: 'POST',
      body: { email, password, remember },
      authRedirect: false,
    })
    user.value = res.user
    useState<boolean>(DEACTIVATED_KEY, () => false).value = false
    twoFactorPending.value = !!res.twoFactorRequired
    return res.twoFactorRequired ? 'two-factor' : 'ok'
  }

  async function verifyTwoFactor(code: string) {
    const res = await api<{ user: User }>('/v1/auth/two-factor', { method: 'POST', body: { code }, authRedirect: false })
    user.value = res.user
    twoFactorPending.value = false
  }

  async function fetchMe() {
    try {
      const me = await api<User>('/v1/auth/me', { authRedirect: false })
      user.value = me
      // After a reload the login response is gone: /me says whether this session still owes the code.
      twoFactorPending.value = me.twoFactorEnabled && me.twoFactorPassed !== true
    } catch (err) {
      if (errorStatus(err) !== 401) throw err
      user.value = null
    }
    return user.value ?? null
  }

  async function logout() {
    try {
      await api('/v1/auth/logout', { method: 'POST', authRedirect: false })
    } finally {
      user.value = null
      twoFactorPending.value = false
      await navigateTo('/login')
    }
  }

  return { user, twoFactorPending, isAdmin, needsTwoFactorSetup, login, verifyTwoFactor, fetchMe, logout }
}
