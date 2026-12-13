/**
 * Lead-form engine driven by a published form config (see app/data/export.ts).
 *  - Client-side validation derived from the config (server re-validates against the same version)
 *  - Honeypot + time-to-submit trap (server re-checks both)
 *  - Optional Cloudflare Turnstile token
 *  - Posts JSON to `${apiBase}/v1/forms/{key}/submit`; analytics events via `track()`
 */
import type { FormField, VersionedForm } from '~/types/forms'
import { siteExport } from '~/data/export'

type Value = string | boolean | string[]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URLISH = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i

export function track(event: string, params: Record<string, unknown> = {}) {
  if (!import.meta.client) return
  const w = window as any
  w.dataLayer?.push({ event, ...params })
  w.gtag?.('event', event, params)
  w.plausible?.(event, { props: params })
}

const initialValue = (f: FormField): Value => (f.type === 'checkbox' ? false : f.type === 'multiselect' ? [] : '')

/** Error message for one field value, or '' when valid. Exported for reuse/tests. */
export function validateValue(f: FormField, v: Value): string {
  const label = f.label.toLowerCase()
  const s = typeof v === 'string' ? v.trim() : v
  const empty = s === '' || s === false || (Array.isArray(s) && s.length === 0)
  if (f.required && empty) {
    return f.requiredMessage || (f.type === 'checkbox' ? `Please confirm ${label}.` : `Please enter your ${label}.`)
  }
  if (typeof s === 'string' && s) {
    if (f.type === 'email' && !EMAIL.test(s)) return 'Please enter a valid email address.'
    if (f.type === 'url' && !URLISH.test(s)) return 'Please enter a valid website or store URL.'
    if (f.max && s.length > f.max) return `Please keep this under ${f.max} characters.`
    if (f.min && s.length < f.min) return `Please add a little more detail (at least ${f.min} characters).`
  }
  return ''
}

export function useLeadForm(config: VersionedForm, context: Record<string, string> = {}) {
  const { public: cfg } = useRuntimeConfig()
  const fields = config.fields.filter((f) => f.visible)
  const byName = new Map(config.fields.map((f) => [f.name, f]))
  const values = reactive<Record<string, Value>>(Object.fromEntries(config.fields.map((f) => [f.name, initialValue(f)])))
  const errors = reactive<Record<string, string>>({})
  const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
  const serverMessage = ref('')
  const honeypot = ref('')
  const startedAt = ref(Date.now())
  const started = ref(false)

  const validateField = (name: string) => {
    const f = byName.get(name)
    if (!f || !f.visible) return true
    const msg = validateValue(f, values[name] as Value)
    if (msg) errors[name] = msg
    else delete errors[name]
    return !msg
  }

  const validate = (names?: string[]) => {
    const list = names ?? fields.map((f) => f.name)
    return list.map(validateField).every(Boolean)
  }

  // Clear errors live as the user fixes a field, so the layout is stable before they
  // click submit (otherwise a blur-triggered error removal shifts the button mid-click).
  watch(() => JSON.stringify(values), () => {
    for (const k of Object.keys(errors)) validateField(k)
  })

  const markStarted = () => {
    if (started.value) return
    started.value = true
    startedAt.value = Date.now()
    track('form_start', { form: config.key })
  }

  const submit = async () => {
    if (status.value === 'sending') return false // no double submit; Turnstile tokens are single-use
    if (!validate()) {
      status.value = 'idle'
      nextTick(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus())
      return false
    }
    status.value = 'sending'
    serverMessage.value = ''
    try {
      const turnstile = (document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null)?.value
      const base = String(cfg.apiBase || '').replace(/\/+$/, '')
      const res = await fetch(`${base}/v1/forms/${encodeURIComponent(config.key)}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...values,
          ...context,
          page: location.pathname,
          version: config.version,
          website: honeypot.value, // honeypot (must stay empty)
          elapsed: Date.now() - startedAt.value,
          turnstile,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) {
        if (data.errors) Object.assign(errors, data.errors)
        serverMessage.value = data.message || 'Something went wrong. Please try again, or email us directly.'
        status.value = 'error'
        return false
      }
      status.value = 'success'
      track('form_submit', { form: config.key })
      return true
    } catch {
      serverMessage.value = 'We couldn’t reach the server. Please check your connection and try again.'
      status.value = 'error'
      return false
    }
  }

  const turnstileKey = String(cfg.turnstileSiteKey || siteExport.settings.turnstileSiteKey || '')
  return { values, errors, status, serverMessage, honeypot, validate, validateField, submit, markStarted, turnstileKey }
}
