<script setup lang="ts">
definePageMeta({ layout: 'bare' })
useHead({ title: 'Sign in · Hive Admin' })

const auth = useAuth()
const route = useRoute()

const email = ref('')
const password = ref('')
const remember = ref(false)
const error = ref('')
const busy = ref(false)
const notice = computed(() =>
  route.query.reset ? 'Your password is set. Sign in with it now.' : '',
)
const deactivated = computed(() => route.query.reason === 'deactivated')

async function submit() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    const result = await auth.login(email.value.trim(), password.value, remember.value)
    const next = safeRedirect(route.query.redirect)
    await navigateTo(result === 'two-factor' ? { path: '/two-factor', query: next !== '/' ? { redirect: next } : {} } : next)
  } catch (err) {
    error.value = apiErrorMessage(err)
    password.value = ''
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <p class="hx-eyebrow !text-mist">Back office</p>
    <h1 class="hx-h1 mt-2 !text-[#F4F7F2]">Sign in</h1>
    <p v-if="notice" class="hx-note mt-5">{{ notice }}</p>
    <p v-if="deactivated" role="status" class="hx-alert mt-5">
      Your account has been deactivated. Ask an administrator if you need access again.
    </p>
    <form class="mt-6 space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label for="email" class="hx-label">Email</label>
        <input id="email" v-model="email" type="email" autocomplete="username" required class="hx-input" :aria-invalid="!!error">
      </div>
      <div>
        <div class="flex items-baseline justify-between">
          <label for="password" class="hx-label">Password</label>
          <NuxtLink to="/forgot-password" class="text-mist text-xs hover:text-[#F4F7F2]">Forgot password?</NuxtLink>
        </div>
        <input id="password" v-model="password" type="password" autocomplete="current-password" required class="hx-input" :aria-invalid="!!error">
      </div>
      <label class="text-mist flex items-center gap-2 text-sm">
        <input v-model="remember" type="checkbox" class="accent-[var(--color-chloro)]"> Keep me signed in on this device
      </label>
      <p v-if="error" role="alert" class="hx-alert">{{ error }}</p>
      <button type="submit" class="hx-btn w-full" :disabled="busy || !email || !password">
        {{ busy ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>
  </div>
</template>
