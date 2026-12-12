<script setup lang="ts">
definePageMeta({ layout: 'bare' })

// Reached from the reset email or from an invite: /reset-password?token=…&email=…[&invite=1]
const route = useRoute()
const { api } = useApi()
const one = (v: unknown) => (Array.isArray(v) ? v[0] : v) as string | undefined
const token = computed(() => one(route.query.token) ?? '')
const email = computed(() => one(route.query.email) ?? '')
const invite = computed(() => one(route.query.invite) === '1')
useHead({ title: () => `${invite.value ? 'Set your password' : 'Choose a new password'} · Hive Admin` })

const password = ref('')
const confirmation = ref('')
const touched = ref(false)
const error = ref('')
const busy = ref(false)
const problem = computed(() => passwordProblem(password.value, confirmation.value))

async function submit() {
  touched.value = true
  if (busy.value || problem.value) return
  error.value = ''
  busy.value = true
  try {
    await api('/v1/auth/reset-password', {
      method: 'POST',
      body: { token: token.value, email: email.value, password: password.value, password_confirmation: confirmation.value },
      authRedirect: false,
    })
    await navigateTo({ path: '/login', query: { reset: '1' } })
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <p v-if="invite" class="hx-eyebrow !text-mist">Welcome to Hive Admin</p>
    <h1 class="hx-h1 mt-2 !text-[#F4F7F2]">{{ invite ? 'Set your password' : 'Choose a new password' }}</h1>
    <template v-if="!token || !email">
      <p class="hx-alert mt-6" role="alert">This link is incomplete. Open the link from your email again, or request a new one.</p>
      <NuxtLink to="/forgot-password" class="hx-btn mt-5 w-full">Request a new link</NuxtLink>
    </template>
    <form v-else class="mt-6 space-y-4" novalidate @submit.prevent="submit">
      <p class="text-mist text-sm">
        {{ invite ? 'You were invited as' : 'For' }} <span class="text-[#F4F7F2]">{{ email }}</span>. Use at least 12 characters.
      </p>
      <input type="email" :value="email" autocomplete="username" class="sr-only" tabindex="-1" aria-hidden="true" readonly>
      <div>
        <label for="password" class="hx-label">{{ invite ? 'Password' : 'New password' }}</label>
        <input
          id="password" v-model="password" type="password" autocomplete="new-password" minlength="12" required
          class="hx-input" :aria-invalid="touched && !!problem" aria-describedby="password-help"
        >
        <p id="password-help" class="text-mist mt-1 text-xs">{{ password.length }}/12 characters minimum</p>
      </div>
      <div>
        <label for="password_confirmation" class="hx-label">Confirm password</label>
        <input
          id="password_confirmation" v-model="confirmation" type="password" autocomplete="new-password" required
          class="hx-input" :aria-invalid="touched && !!problem"
        >
      </div>
      <p v-if="touched && problem" role="alert" class="hx-alert">{{ problem }}</p>
      <p v-else-if="error" role="alert" class="hx-alert">{{ error }}</p>
      <button type="submit" class="hx-btn w-full" :disabled="busy">
        {{ busy ? 'Saving…' : invite ? 'Set password' : 'Save new password' }}
      </button>
    </form>
    <NuxtLink to="/login" class="text-mist mt-5 inline-block text-xs hover:text-[#F4F7F2]">Back to sign in</NuxtLink>
  </div>
</template>
