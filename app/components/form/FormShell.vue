<script setup lang="ts">
/** Shared bits: honeypot, optional Turnstile, consent, status messages. */
const props = defineProps<{ dark?: boolean; turnstileKey?: string; status: string; message?: string }>()
const honeypot = defineModel<string>('honeypot', { default: '' })

if (props.turnstileKey) {
  useHead({ script: [{ src: 'https://challenges.cloudflare.com/turnstile/v0/api.js', async: true, defer: true }] })
}
</script>

<template>
  <div>
    <!-- Honeypot: hidden from people and assistive tech; bots tend to fill it -->
    <div aria-hidden="true" class="absolute -left-[9999px] size-px overflow-hidden">
      <label>Website <input v-model="honeypot" type="text" name="website" tabindex="-1" autocomplete="off"></label>
    </div>
    <div v-if="turnstileKey" class="cf-turnstile mt-4" :data-sitekey="turnstileKey" :data-theme="dark ? 'dark' : 'light'" />
    <p v-if="status === 'error' && message" role="alert" class="mt-4 rounded-sm border border-danger/30 bg-danger/5 p-4 text-sm text-danger" :class="dark && 'text-[#F08A78]!'">{{ message }}</p>
  </div>
</template>
