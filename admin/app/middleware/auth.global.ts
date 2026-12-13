import { DEACTIVATED_KEY } from '~/composables/useApi'

/** Pages that work without a session. /two-factor needs a password-authenticated session. */
const PUBLIC = new Set(['/login', '/forgot-password', '/reset-password'])

export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuth()

  // First navigation: ask the API who we are (a 401 here just means "signed out").
  if (auth.user.value === undefined) {
    try {
      await auth.fetchMe()
    } catch {
      auth.user.value = null // API unreachable: treat as signed out so the login page still renders
    }
  }
  const user = auth.user.value

  if (PUBLIC.has(to.path)) {
    // A signed-in user has no business on the login page (reset links still work: they may be for someone else).
    if (user && to.path === '/login') return navigateTo(auth.twoFactorPending.value ? '/two-factor' : '/')
    return
  }

  if (!user) {
    // A deactivation seen by an API call wins over "come back here after signing in".
    if (useState<boolean>(DEACTIVATED_KEY, () => false).value) return navigateTo({ path: '/login', query: { reason: 'deactivated' } })
    return navigateTo(to.fullPath === '/' ? '/login' : { path: '/login', query: { redirect: to.fullPath } })
  }

  if (to.path === '/two-factor') {
    return user.twoFactorEnabled ? undefined : navigateTo('/')
  }
  if (auth.twoFactorPending.value) return navigateTo('/two-factor')

  // Admins must enable 2FA before anything else (the API answers two_factor_setup_required too).
  if (auth.needsTwoFactorSetup.value && to.path !== '/account') {
    return navigateTo({ path: '/account', query: { setup2fa: '1' } })
  }

  if (to.meta.adminOnly && !auth.isAdmin.value) return navigateTo('/')
})
