<script setup lang="ts">
import type { User } from '~/composables/useAuth'

useHead({ title: 'Account · Hive Admin' })

const auth = useAuth()
const route = useRoute()
const { api } = useApi()

const me = computed(() => auth.user.value)
// An admin without 2FA can only reach the 2FA endpoints until it is set up (API: two_factor_setup_required).
const setupOnly = computed(() => auth.needsTwoFactorSetup.value)
const setupRequested = computed(() => route.query.setup2fa === '1')

/* ── Two-factor setup ─────────────────────────────────────────────── */
const setup = ref<{ secret: string; qrSvg: string } | null>(null)
// Rendered as an <img> data URL (never v-html), so markup in the SVG cannot run in the admin.
const qrSrc = computed(() => (setup.value ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(setup.value.qrSvg)}` : ''))
const setupCode = ref('')
const tfError = ref('')
const tfNotice = ref('')
const tfBusy = ref(false)

async function startSetup() {
  tfError.value = ''
  tfBusy.value = true
  try {
    setup.value = await api<{ secret: string; qrSvg: string }>('/v1/me/two-factor', { method: 'POST' })
  } catch (err) {
    tfError.value = apiErrorMessage(err)
  } finally {
    tfBusy.value = false
  }
}

async function confirmSetup() {
  tfError.value = ''
  tfBusy.value = true
  try {
    const res = await api<{ user: User }>('/v1/me/two-factor/confirm', { method: 'POST', body: { code: setupCode.value.trim() } })
    auth.user.value = res.user
    auth.twoFactorPending.value = false
    setup.value = null
    setupCode.value = ''
    tfNotice.value = 'Two-factor authentication is on.'
    if (setupRequested.value) await navigateTo('/account', { replace: true })
    await loadSessions()
  } catch (err) {
    tfError.value = apiErrorMessage(err)
  } finally {
    tfBusy.value = false
  }
}

const disablePassword = ref('')
const disableCode = ref('')
async function disableTwoFactor() {
  tfError.value = ''
  tfBusy.value = true
  try {
    const res = await api<{ user: User }>('/v1/me/two-factor', { method: 'DELETE', body: { password: disablePassword.value, code: disableCode.value.trim() } })
    auth.user.value = res.user
    disablePassword.value = ''
    disableCode.value = ''
    tfNotice.value = 'Two-factor authentication is off.'
  } catch (err) {
    tfError.value = apiErrorMessage(err)
  } finally {
    tfBusy.value = false
  }
}

/* ── Sessions ─────────────────────────────────────────────────────── */
interface Session { id: string; ipAddress: string | null; userAgent: string | null; lastActivity: string; current: boolean }
const sessions = ref<Session[]>([])
const sessionsError = ref('')
const sessionsLoading = ref(false)

async function loadSessions() {
  if (setupOnly.value) return
  sessionsLoading.value = true
  sessionsError.value = ''
  try {
    sessions.value = await api<Session[]>('/v1/me/sessions')
  } catch (err) {
    sessionsError.value = apiErrorMessage(err)
  } finally {
    sessionsLoading.value = false
  }
}

async function revoke(s: Session) {
  sessionsError.value = ''
  try {
    await api(`/v1/me/sessions/${encodeURIComponent(s.id)}`, { method: 'DELETE' })
    sessions.value = sessions.value.filter((x) => x.id !== s.id)
  } catch (err) {
    sessionsError.value = apiErrorMessage(err)
  }
}

function device(ua: string | null) {
  if (!ua) return 'Unknown device'
  const browser = /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser'
  const os = /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'macOS' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Linux/.test(ua) ? 'Linux' : ''
  return os ? `${browser} on ${os}` : browser
}

/* ── Password ─────────────────────────────────────────────────────── */
const current = ref('')
const next = ref('')
const nextConfirm = ref('')
const pwTouched = ref(false)
const pwError = ref('')
const pwNotice = ref('')
const pwBusy = ref(false)
const pwProblem = computed(() => passwordProblem(next.value, nextConfirm.value))

async function changePassword() {
  pwTouched.value = true
  pwNotice.value = ''
  if (pwBusy.value || pwProblem.value || !current.value) return
  pwError.value = ''
  pwBusy.value = true
  try {
    await api('/v1/me/password', {
      method: 'PUT',
      body: { current_password: current.value, password: next.value, password_confirmation: nextConfirm.value },
    })
    current.value = next.value = nextConfirm.value = ''
    pwTouched.value = false
    pwNotice.value = 'Password changed. Your other sessions were signed out.'
    await loadSessions()
  } catch (err) {
    pwError.value = apiErrorMessage(err)
  } finally {
    pwBusy.value = false
  }
}

onMounted(loadSessions)
</script>

<template>
  <div class="space-y-8">
    <div>
      <p class="hx-eyebrow">Account</p>
      <h1 class="hx-h1 mt-2">{{ me?.name }}</h1>
      <p class="text-slate mt-1">{{ me?.email }} · <span class="capitalize">{{ me?.role }}</span></p>
    </div>

    <p v-if="setupOnly" class="hx-alert" role="status">
      Administrators must turn on two-factor authentication before using the admin. Set it up below.
    </p>

    <!-- Two-factor -->
    <section class="hx-card p-6" aria-labelledby="tf-title">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 id="tf-title" class="hx-h2">Two-factor authentication</h2>
        <span class="hx-chip hx-dot" :class="me?.twoFactorEnabled ? 'text-leaf' : 'text-amber'">
          <span class="text-navy">{{ me?.twoFactorEnabled ? 'On' : 'Off' }}</span>
        </span>
      </div>
      <p v-if="tfNotice" class="hx-note mt-4" role="status">{{ tfNotice }}</p>
      <p v-if="tfError" class="hx-alert mt-4" role="alert">{{ tfError }}</p>

      <template v-if="!me?.twoFactorEnabled">
        <p class="text-slate mt-3 text-sm">Use an authenticator app (1Password, Google Authenticator, Authy…) to get a 6-digit code at each sign-in.</p>
        <button v-if="!setup" type="button" class="hx-btn mt-5" :disabled="tfBusy" @click="startSetup">Set up two-factor</button>
        <div v-else class="mt-5 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
          <img :src="qrSrc" alt="QR code for your authenticator app" width="192" height="192" class="rounded-xl bg-white p-2 shadow-[0_0_0_1px_var(--color-line)]">
          <form class="space-y-4" novalidate @submit.prevent="confirmSetup">
            <p class="text-slate text-sm">Scan the code, or enter this key by hand:</p>
            <code class="bg-cream block rounded-lg px-3 py-2 font-mono text-sm break-all select-all">{{ setup.secret }}</code>
            <div>
              <label for="setup-code" class="hx-label">Code from the app</label>
              <input id="setup-code" v-model="setupCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" class="hx-input max-w-48 font-mono tracking-[.3em]">
            </div>
            <button type="submit" class="hx-btn" :disabled="tfBusy || setupCode.trim().length < 6">Confirm and turn on</button>
          </form>
        </div>
      </template>
      <template v-else-if="!auth.isAdmin.value">
        <form class="mt-5 grid max-w-xl gap-4 sm:grid-cols-2" novalidate @submit.prevent="disableTwoFactor">
          <p class="text-slate text-sm sm:col-span-2">To turn two-factor off, confirm your password and a current code.</p>
          <div>
            <label for="disable-password" class="hx-label">Password</label>
            <input id="disable-password" v-model="disablePassword" type="password" autocomplete="current-password" class="hx-input">
          </div>
          <div>
            <label for="disable-code" class="hx-label">Code</label>
            <input id="disable-code" v-model="disableCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" class="hx-input font-mono">
          </div>
          <div class="sm:col-span-2">
            <button type="submit" class="hx-btn-danger" :disabled="tfBusy || !disablePassword || disableCode.trim().length < 6">Turn off two-factor</button>
          </div>
        </form>
      </template>
      <p v-else class="text-slate mt-3 text-sm">Two-factor stays on for administrators.</p>
    </section>

    <template v-if="!setupOnly">
      <!-- Sessions -->
      <section class="hx-card p-6" aria-labelledby="sessions-title">
        <h2 id="sessions-title" class="hx-h2">Signed-in sessions</h2>
        <p v-if="sessionsError" class="hx-alert mt-4" role="alert">{{ sessionsError }}</p>
        <p v-if="sessionsLoading && !sessions.length" class="text-slate mt-4 text-sm">Loading…</p>
        <ul v-else class="divide-line mt-4 divide-y">
          <li v-for="s in sessions" :key="s.id" class="flex flex-wrap items-center justify-between gap-3 py-3">
            <div class="min-w-0">
              <p class="text-navy font-medium">
                {{ device(s.userAgent) }}
                <span v-if="s.current" class="hx-chip text-leaf ml-2 !py-0.5 text-xs">This device</span>
              </p>
              <p class="text-slate text-xs">{{ s.ipAddress ?? 'Unknown IP' }} · last active {{ new Date(s.lastActivity).toLocaleString() }}</p>
            </div>
            <button v-if="!s.current" type="button" class="hx-btn-ghost" @click="revoke(s)">Sign out</button>
          </li>
        </ul>
      </section>

      <!-- Password -->
      <section class="hx-card p-6" aria-labelledby="pw-title">
        <h2 id="pw-title" class="hx-h2">Change password</h2>
        <form class="mt-5 grid max-w-xl gap-4" novalidate @submit.prevent="changePassword">
          <input type="email" :value="me?.email" autocomplete="username" class="sr-only" tabindex="-1" aria-hidden="true" readonly>
          <div>
            <label for="current-password" class="hx-label">Current password</label>
            <input id="current-password" v-model="current" type="password" autocomplete="current-password" class="hx-input">
          </div>
          <div>
            <label for="new-password" class="hx-label">New password</label>
            <input id="new-password" v-model="next" type="password" autocomplete="new-password" minlength="12" class="hx-input" :aria-invalid="pwTouched && !!pwProblem">
            <p class="text-slate mt-1 text-xs">At least 12 characters. Changing it signs out your other sessions.</p>
          </div>
          <div>
            <label for="new-password-confirm" class="hx-label">Confirm new password</label>
            <input id="new-password-confirm" v-model="nextConfirm" type="password" autocomplete="new-password" class="hx-input" :aria-invalid="pwTouched && !!pwProblem">
          </div>
          <p v-if="pwTouched && pwProblem" class="hx-alert" role="alert">{{ pwProblem }}</p>
          <p v-else-if="pwError" class="hx-alert" role="alert">{{ pwError }}</p>
          <p v-if="pwNotice" class="hx-note" role="status">{{ pwNotice }}</p>
          <div>
            <button type="submit" class="hx-btn" :disabled="pwBusy || !current">{{ pwBusy ? 'Saving…' : 'Change password' }}</button>
          </div>
        </form>
      </section>
    </template>
  </div>
</template>
