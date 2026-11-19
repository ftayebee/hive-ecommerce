<script setup lang="ts">
import { marketplaces, revenueBands, adSpendBands, challenges, sources } from '~/data/form-options'

/** Two-step Growth Audit form (step 1 captures the lead; step 2 qualifies). */
const props = defineProps<{ light?: boolean }>()
const step = ref(1)
const f = useLeadForm('growth-audit', {
  name: '', email: '', store: '', marketplace: '', revenue: '', adSpend: '', challenge: '', message: '', source: '', consent: false,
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
const send = async () => { if (await f.submit()) await navigateTo('/growth-audit/thank-you/') }
</script>

<template>
  <form novalidate class="relative" aria-labelledby="audit-form-title" @submit.prevent="step === 1 ? next() : send()" @focusin="f.markStarted">
    <div class="mb-10 flex items-baseline justify-between gap-4">
      <h2 id="audit-form-title" class="d-sm">Request your free audit</h2>
      <p class="meta tabular-nums" :class="props.light ? 'text-mute-d' : 'text-mute'" aria-live="polite">Step {{ step }} / 2</p>
    </div>
    <div class="mb-10 grid grid-cols-2 gap-1.5" aria-hidden="true">
      <span class="h-[3px]" :class="props.light ? 'bg-chloro' : 'bg-ink'" />
      <span class="h-[3px] transition-colors duration-700" :class="step === 2 ? (props.light ? 'bg-chloro' : 'bg-ink') : (props.light ? 'bg-rule-d' : 'bg-rule')" />
    </div>
    <fieldset v-show="step === 1" class="grid gap-8">
      <legend class="sr-only">About you and your store</legend>
      <FormField v-model="f.values.name" name="name" label="Full name" required autocomplete="name" :light="light" :error="f.errors.name" @blur="f.validateField('name')" />
      <FormField v-model="f.values.email" name="email" type="email" label="Work email" required autocomplete="email" :light="light" :error="f.errors.email" @blur="f.validateField('email')" />
      <FormField v-model="f.values.store" name="store" label="Store URL or brand name" required placeholder="amazon.com/stores/yourbrand" :light="light" :error="f.errors.store" @blur="f.validateField('store')" />
      <FormField v-model="f.values.marketplace" name="marketplace" type="select" label="Main marketplace" required :options="marketplaces" :light="light" :error="f.errors.marketplace" @blur="f.validateField('marketplace')" />
      <div class="flex flex-wrap items-center gap-5">
        <UiBtn type="submit" :variant="light ? 'chloro' : 'solid'">Continue</UiBtn>
        <p class="text-sm" :class="light ? 'text-mute-d' : 'text-mute'">About a minute. Step 2 is optional.</p>
      </div>
    </fieldset>
    <fieldset v-show="step === 2" class="grid gap-8">
      <legend class="sr-only">About your business (optional)</legend>
      <div class="grid gap-8 sm:grid-cols-2">
        <FormField v-model="f.values.revenue" name="revenue" type="select" label="Monthly revenue" :options="revenueBands" :light="light" />
        <FormField v-model="f.values.adSpend" name="adSpend" type="select" label="Monthly ad spend" :options="adSpendBands" :light="light" />
      </div>
      <FormField v-model="f.values.challenge" name="challenge" type="select" label="Biggest challenge" :options="challenges" :light="light" />
      <FormField v-model="f.values.message" name="message" type="textarea" label="Anything else?" :rows="3" :light="light" :error="f.errors.message" />
      <FormField v-model="f.values.source" name="source" type="select" label="How did you hear about us?" :options="sources" :light="light" />
      <FormField v-model="f.values.consent" name="consent" type="checkbox" label="Consent" required :light="light" :error="f.errors.consent">
        I agree that Hive Ecommerce may contact me about this request and process my data as described in the <NuxtLink to="/privacy-policy/" class="underline underline-offset-2" target="_blank">Privacy Policy</NuxtLink>.
      </FormField>
      <FormShell v-model:honeypot="f.honeypot.value" :light="light" :turnstile-key="f.turnstileKey" :status="f.status.value" :message="f.serverMessage.value" />
      <div class="flex flex-wrap items-center gap-5">
        <UiBtn type="submit" :variant="light ? 'chloro' : 'solid'" :loading="f.status.value === 'sending'">Request my audit</UiBtn>
        <UiBtn variant="text" :arrow="false" @click="step = 1">Back</UiBtn>
      </div>
    </fieldset>
  </form>
</template>
