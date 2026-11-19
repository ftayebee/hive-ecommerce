<script setup lang="ts">
/** Honeypot, optional Turnstile and server error message. */
const props = defineProps<{ light?: boolean; turnstileKey?: string; status: string; message?: string }>()
const honeypot = defineModel<string>('honeypot', { default: '' })
if (props.turnstileKey) useHead({ script: [{ src: 'https://challenges.cloudflare.com/turnstile/v0/api.js', async: true, defer: true }] })
</script>

<template>
  <div>
    <div aria-hidden="true" class="absolute -left-[9999px] size-px overflow-hidden"><label>Website <input v-model="honeypot" type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div v-if="turnstileKey" class="cf-turnstile mt-4" :data-sitekey="turnstileKey" :data-theme="light ? 'dark' : 'light'" />
    <p v-if="status === 'error' && message" role="alert" class="mt-4 border-l-2 border-danger pl-4 text-sm" :class="light ? 'text-[#F2A493]' : 'text-danger'">{{ message }}</p>
  </div>
</template>
