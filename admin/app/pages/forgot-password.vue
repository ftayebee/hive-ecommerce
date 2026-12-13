<script setup lang="ts">
definePageMeta({ layout: 'bare' })
useHead({ title: 'Reset your password · Hive Admin' })

const { api } = useApi()
const email = ref('')
const sent = ref(false)
const error = ref('')
const busy = ref(false)

async function submit() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    await api('/v1/auth/forgot-password', { method: 'POST', body: { email: email.value.trim() }, authRedirect: false })
    sent.value = true
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="hx-h1 !text-[#F4F7F2]">Reset your password</h1>
    <template v-if="sent">
      <p class="hx-note mt-6" role="status">If that address has an account, a reset link is on its way.</p>
    </template>
    <form v-else class="mt-6 space-y-4" novalidate @submit.prevent="submit">
      <p class="text-mist text-sm">Enter your account email and we will send you a link to set a new password.</p>
      <div>
        <label for="email" class="hx-label">Email</label>
        <input id="email" v-model="email" type="email" autocomplete="username" required class="hx-input" :aria-invalid="!!error">
      </div>
      <p v-if="error" role="alert" class="hx-alert">{{ error }}</p>
      <button type="submit" class="hx-btn w-full" :disabled="busy || !email">{{ busy ? 'Sending…' : 'Send reset link' }}</button>
    </form>
    <NuxtLink to="/login" class="text-mist mt-5 inline-block text-xs hover:text-[#F4F7F2]">Back to sign in</NuxtLink>
  </div>
</template>
