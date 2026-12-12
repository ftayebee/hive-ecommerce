<script setup lang="ts">
definePageMeta({ layout: 'bare' })
useHead({ title: 'Two-factor authentication · Hive Admin' })

const auth = useAuth()
const route = useRoute()
const code = ref('')
const error = ref('')
const busy = ref(false)

async function submit() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    await auth.verifyTwoFactor(code.value.trim())
    await navigateTo(safeRedirect(route.query.redirect))
  } catch (err) {
    error.value = apiErrorMessage(err)
    code.value = ''
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <p class="hx-eyebrow !text-mist">Step 2 of 2</p>
    <h1 class="hx-h1 mt-2 !text-[#F4F7F2]">Two-factor check</h1>
    <p class="text-mist mt-3 text-sm">Enter the 6-digit code from your authenticator app.</p>
    <form class="mt-6 space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label for="code" class="hx-label">Authentication code</label>
        <input
          id="code" v-model="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10"
          required class="hx-input text-center font-mono text-lg tracking-[.4em]" :aria-invalid="!!error"
        >
      </div>
      <p v-if="error" role="alert" class="hx-alert">{{ error }}</p>
      <button type="submit" class="hx-btn w-full" :disabled="busy || code.trim().length < 6">
        {{ busy ? 'Checking…' : 'Verify' }}
      </button>
    </form>
    <button type="button" class="text-mist mt-5 text-xs hover:text-[#F4F7F2]" @click="auth.logout()">
      Use a different account
    </button>
  </div>
</template>
