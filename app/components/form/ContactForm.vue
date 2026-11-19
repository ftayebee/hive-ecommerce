<script setup lang="ts">
import { serviceInterests } from '~/data/form-options'

/** Short inquiry form. `service` pre-fills context (service pages); `compact` drops company/interest. */
const props = withDefaults(defineProps<{ service?: string; compact?: boolean; light?: boolean; formType?: string }>(), { formType: 'contact' })
const f = useLeadForm(props.formType, { name: '', email: '', company: '', interest: '', store: '', message: '', consent: false }, {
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
    <div v-if="done" role="status" class="py-6">
      <p class="d-md">Message <span class="serif" :class="light ? 'text-chloro' : 'text-deep'">received.</span></p>
      <p class="mt-4 lede" :class="light ? 'text-mute-d' : 'text-mute'">A strategist will reply by email, usually within one business day.</p>
    </div>
    <form v-else novalidate class="relative grid gap-8" @submit.prevent="send" @focusin="f.markStarted">
      <div class="grid gap-8 sm:grid-cols-2">
        <FormField v-model="f.values.name" name="name" label="Name" required autocomplete="name" :light="light" :error="f.errors.name" @blur="f.validateField('name')" />
        <FormField v-model="f.values.email" name="email" type="email" label="Email" required autocomplete="email" :light="light" :error="f.errors.email" @blur="f.validateField('email')" />
      </div>
      <div v-if="!compact" class="grid gap-8 sm:grid-cols-2">
        <FormField v-model="f.values.company" name="company" label="Company or brand" autocomplete="organization" :light="light" />
        <FormField v-model="f.values.interest" name="interest" type="select" label="Interested in" :options="serviceInterests" :light="light" />
      </div>
      <FormField v-else v-model="f.values.store" name="store" label="Store URL or brand" :light="light" />
      <FormField v-model="f.values.message" name="message" type="textarea" :label="service ? 'What would you like help with?' : 'How can we help?'" required :rows="compact ? 3 : 4" :light="light" :error="f.errors.message" @blur="f.validateField('message')" />
      <FormField v-model="f.values.consent" name="consent" type="checkbox" label="Consent" required :light="light" :error="f.errors.consent">
        I agree that Hive Ecommerce may contact me about this inquiry, as described in the <NuxtLink to="/privacy-policy/" class="underline underline-offset-2" target="_blank">Privacy Policy</NuxtLink>.
      </FormField>
      <FormShell v-model:honeypot="f.honeypot.value" :light="light" :turnstile-key="f.turnstileKey" :status="f.status.value" :message="f.serverMessage.value" />
      <div><UiBtn type="submit" :variant="light ? 'chloro' : 'solid'" :loading="f.status.value === 'sending'">Send message</UiBtn></div>
    </form>
  </div>
</template>
