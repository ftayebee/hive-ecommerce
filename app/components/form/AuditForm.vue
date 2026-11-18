<script setup lang="ts">
import { marketplaces, revenueBands, adSpendBands, challenges, sources } from '~/data/form-options'

/** Two-step Growth Audit form. Step 1 = essentials (lead captured), step 2 = optional qualification. */
const step = ref(1)
const f = useLeadForm('growth-audit', {
  name: '', email: '', store: '', marketplace: '',
  revenue: '', adSpend: '', challenge: '', message: '', source: '', consent: false,
}, {
  name: { required: true, label: 'your name', max: 120 },
  email: { required: true, email: true, label: 'your work email', max: 200 },
  store: { required: true, label: 'your store URL or brand name', max: 300 },
  marketplace: { required: true, label: 'your main marketplace', message: 'Please choose your main marketplace.' },
  message: { label: 'message', max: 3000 },
  consent: { required: true, label: 'consent', message: 'Please confirm you agree so we can reply.' },
})

const next = () => {
  if (f.validate(['name', 'email', 'store', 'marketplace'])) step.value = 2
  else nextTick(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus())
}
const send = async () => {
  if (await f.submit()) await navigateTo('/growth-audit/thank-you/')
}
</script>

<template>
  <form novalidate class="relative" aria-labelledby="audit-form-title" @submit.prevent="step === 1 ? next() : send()" @focusin="f.markStarted">
    <div class="mb-8 flex items-center justify-between">
      <h2 id="audit-form-title" class="text-[1.5rem] font-medium tracking-[-.02em]">Request your free audit</h2>
      <p class="eyebrow text-mute-500" aria-live="polite">Step {{ step }} of 2</p>
    </div>
    <div class="mb-8 grid grid-cols-2 gap-2" aria-hidden="true">
      <span class="h-1 rounded-full bg-ink-900" />
      <span class="h-1 rounded-full transition-colors duration-500" :class="step === 2 ? 'bg-ink-900' : 'bg-paper-300'" />
    </div>

    <fieldset v-show="step === 1" class="grid gap-5">
      <legend class="sr-only">About you and your store</legend>
      <FormField v-model="f.values.name" name="name" label="Full name" required autocomplete="name" :error="f.errors.name" @blur="f.validateField('name')" />
      <FormField v-model="f.values.email" name="email" type="email" label="Work email" required autocomplete="email" :error="f.errors.email" @blur="f.validateField('email')" />
      <FormField v-model="f.values.store" name="store" label="Store URL or brand name" required placeholder="e.g. amazon.com/stores/yourbrand or Your Brand" :error="f.errors.store" @blur="f.validateField('store')" />
      <FormField v-model="f.values.marketplace" name="marketplace" type="select" label="Main marketplace" required :options="marketplaces" :error="f.errors.marketplace" @blur="f.validateField('marketplace')" />
      <UiButton type="submit" class="mt-2 w-full justify-between sm:w-auto">Continue</UiButton>
      <p class="text-sm text-mute-500">Takes about a minute. Step 2 is optional, but it helps us prepare.</p>
    </fieldset>

    <fieldset v-show="step === 2" class="grid gap-5">
      <legend class="sr-only">About your business (optional)</legend>
      <div class="grid gap-5 sm:grid-cols-2">
        <FormField v-model="f.values.revenue" name="revenue" type="select" label="Monthly revenue" :options="revenueBands" />
        <FormField v-model="f.values.adSpend" name="adSpend" type="select" label="Monthly ad spend" :options="adSpendBands" />
      </div>
      <FormField v-model="f.values.challenge" name="challenge" type="select" label="Biggest challenge right now" :options="challenges" />
      <FormField v-model="f.values.message" name="message" type="textarea" label="Anything else we should know?" :rows="3" :error="f.errors.message" />
      <FormField v-model="f.values.source" name="source" type="select" label="How did you hear about us?" :options="sources" />
      <FormField v-model="f.values.consent" name="consent" type="checkbox" label="Consent" required :error="f.errors.consent">
        I agree that Hive Ecommerce may contact me about this request and process my data as described in the <NuxtLink to="/privacy-policy/" class="underline underline-offset-2" target="_blank">Privacy Policy</NuxtLink>.
      </FormField>
      <FormShell v-model:honeypot="f.honeypot.value" :turnstile-key="f.turnstileKey" :status="f.status.value" :message="f.serverMessage.value" />
      <div class="mt-2 flex flex-wrap items-center gap-4">
        <UiButton type="submit" :loading="f.status.value === 'sending'">Request my audit</UiButton>
        <button type="button" class="text-sm font-medium text-mute-500 underline-offset-4 hover:underline" @click="step = 1">Back</button>
      </div>
    </fieldset>
  </form>
</template>
