/**
 * Lead-form engine shared by the Growth Audit, Contact and inline service forms.
 *  - Client-side validation (mirrors server rules in public/api/submit.php)
 *  - Honeypot + time-to-submit trap (server re-checks both)
 *  - Optional Cloudflare Turnstile token
 *  - Posts JSON to the configured endpoint; analytics events via `track()`
 */
export type FieldRule = { required?: boolean; email?: boolean; url?: boolean; max?: number; min?: number; label: string; /** custom "required" message */ message?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URLISH = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i

export function track(event: string, params: Record<string, unknown> = {}) {
  if (!import.meta.client) return
  const w = window as any
  w.dataLayer?.push({ event, ...params })
  w.gtag?.('event', event, params)
  w.plausible?.(event, { props: params })
}

export function useLeadForm<T extends Record<string, string | boolean>>(formType: string, initial: T, rules: Partial<Record<keyof T, FieldRule>>) {
  const { public: cfg } = useRuntimeConfig()
  const values = reactive({ ...initial }) as T
  const errors = reactive<Record<string, string>>({})
  const status = ref<'idle' | 'sending' | 'success' | 'error'>('idle')
  const serverMessage = ref('')
  const honeypot = ref('')
  const startedAt = ref(Date.now())
  const started = ref(false)

  const validateField = (key: keyof T) => {
    const r = rules[key]
    if (!r) return true
    const v = values[key]
    const s = typeof v === 'string' ? v.trim() : v
    let msg = ''
    if (r.required && (s === '' || s === false)) msg = r.message ?? (typeof v === 'boolean' ? `Please confirm ${r.label}.` : `Please enter ${r.label}.`)
    else if (typeof s === 'string' && s) {
      if (r.email && !EMAIL.test(s)) msg = 'Please enter a valid email address.'
      else if (r.url && !URLISH.test(s)) msg = 'Please enter a valid website or store URL.'
      else if (r.max && s.length > r.max) msg = `Please keep this under ${r.max} characters.`
      else if (r.min && s.length < r.min) msg = `Please add a little more detail (at least ${r.min} characters).`
    }
    if (msg) errors[key as string] = msg
    else delete errors[key as string]
    return !msg
  }

  const validate = (keys?: (keyof T)[]) => {
    const list = keys ?? (Object.keys(rules) as (keyof T)[])
    return list.map(validateField).every(Boolean)
  }

  // Clear errors live as the user fixes a field, so the layout is stable before they
  // click submit (otherwise a blur-triggered error removal shifts the button mid-click).
  watch(() => ({ ...values }), () => {
    for (const k of Object.keys(errors)) validateField(k as keyof T)
  })

  const markStarted = () => {
    if (started.value) return
    started.value = true
    startedAt.value = Date.now()
    track('form_start', { form: formType })
  }

  const submit = async (extra: Record<string, unknown> = {}) => {
    if (!validate()) {
      status.value = 'idle'
      nextTick(() => (document.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus())
      return false
    }
    status.value = 'sending'
    serverMessage.value = ''
    try {
      const turnstile = (document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null)?.value
      const res = await fetch(cfg.formEndpoint as string, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          form: formType,
          ...values,
          ...extra,
          page: location.pathname,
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
      track('form_submit', { form: formType })
      return true
    } catch {
      serverMessage.value = 'We couldn’t reach the server. Please check your connection and try again.'
      status.value = 'error'
      return false
    }
  }

  return { values, errors, status, serverMessage, honeypot, validate, validateField, submit, markStarted, turnstileKey: cfg.turnstileSiteKey as string }
}
