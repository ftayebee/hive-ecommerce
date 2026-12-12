<script setup lang="ts">
import type { FormField } from '~/types/forms'
import { getForm } from '~/data/export'

/**
 * Renders any published form (contact | service-inquiry | growth-audit | ...) from the site export.
 * Steps, 2-column half-width fields, hidden fields, success panel or redirect all come from the config.
 */
const props = defineProps<{
  formKey: string
  context?: { service?: string }
  light?: boolean
  compact?: boolean
  /** Optional visible heading (shown with the step counter on multi-step forms). */
  heading?: string
  /** Short note shown next to the "Continue" button on non-final steps. */
  stepNote?: string
}>()

const config = getForm(props.formKey)
const f = useLeadForm(config, Object.fromEntries(Object.entries(props.context ?? {}).filter(([, v]) => v)) as Record<string, string>)
const step = ref(1)
const total = config.steps.length
const multi = total > 1
const titleId = `form-${config.key}-title`
const fieldsOf = (n: number) => config.fields.filter((x) => x.step === n && x.visible)
const rows = props.compact || multi ? 3 : 4

const hint = (x: FormField) => (x.type === 'checkbox' ? undefined : x.help)
const consentParts = (x: FormField) => (x.help ?? '').split('Privacy Policy')

const stepLabel = (n: number) => config.steps[n - 1]?.submitLabel || (n === total ? config.submitLabel : 'Continue')
const focusFirstInvalid = () => nextTick(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus())

const next = () => {
  if (f.validate(fieldsOf(step.value).map((x) => x.name))) step.value++
  else focusFirstInvalid()
}

const send = async () => {
  if (f.status.value === 'sending') return
  const ok = await f.submit()
  if (ok) {
    if (config.redirect) await navigateTo(config.redirect)
    return
  }
  // A server-side field error on an earlier step: take the visitor back to it.
  const bad = config.fields.filter((x) => f.errors[x.name]).map((x) => x.step)
  if (bad.length && !bad.includes(step.value)) {
    step.value = Math.min(...bad)
    focusFirstInvalid()
  }
}

const onSubmit = () => (step.value < total ? next() : send())

const done = computed(() => f.status.value === 'success' && !config.redirect)
const msg = computed(() => {
  const m = (config.successMessage || '').trim()
  const hit = m.match(/^(.*?[.!?])\s+(.*)$/s)
  const head = hit ? hit[1]! : m
  const lede = hit ? hit[2]! : ''
  const sp = head.lastIndexOf(' ')
  return { lead: sp > 0 ? head.slice(0, sp + 1) : '', accent: sp > 0 ? head.slice(sp + 1) : head, lede }
})
const accent = (on: boolean) => (props.light ? (on ? 'bg-chloro' : 'bg-rule-d') : (on ? 'bg-ink' : 'bg-rule'))
</script>

<template>
  <div>
    <div v-if="done" role="status" class="py-6">
      <p class="d-md">{{ msg.lead }}<span class="serif" :class="light ? 'text-chloro' : 'text-deep'">{{ msg.accent }}</span></p>
      <p v-if="msg.lede" class="mt-4 lede" :class="light ? 'text-mute-d' : 'text-mute'">{{ msg.lede }}</p>
    </div>
    <form v-else novalidate class="relative" :aria-labelledby="heading ? titleId : undefined" :aria-label="heading ? undefined : config.title" @submit.prevent="onSubmit" @focusin="f.markStarted">
      <template v-if="heading || multi">
        <div class="mb-10 flex items-baseline justify-between gap-4">
          <h2 :id="titleId" class="d-sm">{{ heading }}</h2>
          <p v-if="multi" class="meta tabular-nums" :class="light ? 'text-mute-d' : 'text-mute'" aria-live="polite">Step {{ step }} / {{ total }}</p>
        </div>
        <div v-if="multi" class="mb-10 grid gap-1.5" :style="{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }" aria-hidden="true">
          <span v-for="n in total" :key="n" class="h-[3px] transition-colors duration-700" :class="accent(n <= step)" />
        </div>
      </template>
      <fieldset v-for="n in total" v-show="step === n" :key="n" class="grid gap-8 sm:grid-cols-2">
        <legend class="sr-only">{{ config.steps[n - 1]?.title }}</legend>
        <div v-for="x in fieldsOf(n)" :key="x.name" :class="x.width === 'half' ? '' : 'sm:col-span-2'">
          <FormField
            v-model="f.values[x.name]!" :name="x.name" :type="x.type" :label="x.label" :required="x.required" :options="x.options"
            :placeholder="x.placeholder" :autocomplete="x.autocomplete" :hint="hint(x)" :rows="rows" :light="light" :error="f.errors[x.name]"
            @blur="f.validateField(x.name)"
          >
            <template v-if="x.type === 'checkbox' && x.help">
              <template v-for="(part, i) in consentParts(x)" :key="i"><NuxtLink v-if="i > 0" to="/privacy-policy/" class="underline underline-offset-2" target="_blank">Privacy Policy</NuxtLink>{{ part }}</template>
            </template>
          </FormField>
        </div>
        <div v-if="n === total" class="sm:col-span-2">
          <FormShell v-model:honeypot="f.honeypot.value" :light="light" :turnstile-key="f.turnstileKey" :status="f.status.value" :message="f.serverMessage.value" />
        </div>
        <div class="flex flex-wrap items-center gap-5 sm:col-span-2">
          <UiBtn type="submit" :variant="light ? 'chloro' : 'solid'" :loading="n === total && f.status.value === 'sending'">{{ stepLabel(n) }}</UiBtn>
          <UiBtn v-if="n > 1" variant="text" :arrow="false" @click="step = n - 1">Back</UiBtn>
          <p v-else-if="multi && stepNote" class="text-sm" :class="light ? 'text-mute-d' : 'text-mute'">{{ stepNote }}</p>
        </div>
      </fieldset>
    </form>
  </div>
</template>
