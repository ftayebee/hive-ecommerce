<script setup lang="ts">
import { serviceInterests } from '~/data/form-options'

/**
 * Short inquiry form. `service` pre-fills the interest (used on service pages).
 * `compact` hides the company and interest fields for inline placement.
 */
const props = withDefaults(defineProps<{ service?: string; compact?: boolean; dark?: boolean; formType?: string }>(), { formType: 'contact' })

const f = useLeadForm(props.formType, {
  name: '', email: '', company: '', interest: props.service ? '' : '', store: '', message: '', consent: false,
}, {
  name: { required: true, label: 'your name', max: 120 },
  email: { required: true, email: true, label: 'your email', max: 200 },
  message: { required: true, label: 'a short message', min: 10, max: 3000 },
  consent: { required: true, label: 'consent', message: 'Please confirm you agree so we can reply.' },
})
const done = computed(() => f.status.value === 'success')
const send = () => f.submit(props.service ? { service: props.service } : {})
</script>

<template>
  <div>
    <div v-if="done" role="status" class="rounded-md p-8" :class="dark ? 'bg-ink-800' : 'bg-paper-200'">
      <UiHexTile icon="check" tone="signal" />
      <p class="mt-6 text-h3">Thanks, your message is on its way.</p>
      <p class="mt-2" :class="dark ? 'text-mute-300' : 'text-mute-500'">A strategist will reply by email, usually within one business day.</p>
    </div>
    <form v-else novalidate class="relative grid gap-5" @submit.prevent="send" @focusin="f.markStarted">
      <div class="grid gap-5 sm:grid-cols-2">
        <FormField v-model="f.values.name" name="name" label="Name" required autocomplete="name" :dark="dark" :error="f.errors.name" @blur="f.validateField('name')" />
        <FormField v-model="f.values.email" name="email" type="email" label="Email" required autocomplete="email" :dark="dark" :error="f.errors.email" @blur="f.validateField('email')" />
      </div>
      <div v-if="!compact" class="grid gap-5 sm:grid-cols-2">
        <FormField v-model="f.values.company" name="company" label="Company or brand" autocomplete="organization" :dark="dark" />
        <FormField v-model="f.values.interest" name="interest" type="select" label="I’m interested in" :options="serviceInterests" :dark="dark" />
      </div>
      <FormField v-else v-model="f.values.store" name="store" label="Store URL or brand name" :dark="dark" />
      <FormField v-model="f.values.message" name="message" type="textarea" :label="service ? 'What would you like help with?' : 'How can we help?'" required :rows="compact ? 3 : 5" :dark="dark" :error="f.errors.message" @blur="f.validateField('message')" />
      <FormField v-model="f.values.consent" name="consent" type="checkbox" label="Consent" required :dark="dark" :error="f.errors.consent">
        I agree that Hive Ecommerce may contact me about this inquiry, as described in the <NuxtLink to="/privacy-policy/" class="underline underline-offset-2" target="_blank">Privacy Policy</NuxtLink>.
      </FormField>
      <FormShell v-model:honeypot="f.honeypot.value" :dark="dark" :turnstile-key="f.turnstileKey" :status="f.status.value" :message="f.serverMessage.value" />
      <div>
        <UiButton type="submit" :variant="dark ? 'signal' : 'primary'" :loading="f.status.value === 'sending'">Send message</UiButton>
      </div>
    </form>
  </div>
</template>
