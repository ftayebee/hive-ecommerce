import { FIELD_ID, LENGTH_TYPES, OPTION_TYPES, type AdminFormConfig, type FormField } from '~/types/forms'

export { FIELD_ID }

// Client-side mirror of backend App\Forms\FormSchema. The server stays the authority: its 422
// errors are mapped back onto the same keys (fields.{i}.{prop}, title, steps.{i}.title, ...).

export const RESERVED = ['website', 'elapsed', 'turnstile', 'page', 'form', 'version']
export const LOCKED_NAMES = ['email', 'consent']
const NAME_RE = /^[a-zA-Z][a-zA-Z0-9_]{0,39}$/
const REDIRECT_RE = /^\/(?!\/)[^\s:]*$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Locked = the server-flagged email/consent field itself, whatever its name currently reads. */
export function isLocked(f: Pick<FormField, 'locked'> & Partial<Pick<FormField, 'name'>>): boolean {
  return !!f.locked
}

let seq = 0
/**
 * Gives every field a client id. Fields coming back from the server (no ids) reuse the id of the
 * previous field with the same name, so selection survives a save/restore round-trip.
 */
export function withFieldIds(fields: FormField[], previous: FormField[] = []): FormField[] {
  const byName = new Map<string, string>()
  for (const p of previous) if (p[FIELD_ID] && !byName.has(p.name)) byName.set(p.name, p[FIELD_ID]!)
  const used = new Set<string>()
  for (const f of fields) {
    if (f[FIELD_ID] && !used.has(f[FIELD_ID]!)) { used.add(f[FIELD_ID]!); continue }
    const reuse = byName.get(f.name)
    const id = reuse && !used.has(reuse) ? reuse : `f${++seq}`
    f[FIELD_ID] = id
    used.add(id)
  }
  return fields
}

export const fieldId = (f: FormField) => f[FIELD_ID] ?? ''

/**
 * Removes step i (0-based): its fields move to the previous step (or step 1), later steps shift down,
 * and the locked consent checkbox ends up in the last step (as the server's FormSchema::lockedFields places it).
 */
export function removeStep<C extends Pick<AdminFormConfig, 'steps' | 'fields'>>(c: C, i: number): C {
  if (c.steps.length <= 1 || i < 0 || i >= c.steps.length) return c
  const removed = i + 1
  const last = c.steps.length - 1
  return {
    ...c,
    steps: c.steps.filter((_, j) => j !== i),
    fields: c.fields.map((f) => {
      if (isLocked(f) && f.name === 'consent') return f.step === last ? f : { ...f, step: last }
      if (f.step === removed) return { ...f, step: Math.max(1, removed - 1) }
      if (f.step > removed) return { ...f, step: f.step - 1 }
      return f
    }),
  }
}

/** Errors for one field, keyed by property (name, label, options, min, max, step...). */
export function validateField(f: FormField, ctx: { stepCount?: number; otherNames?: string[] } = {}): Record<string, string> {
  const e: Record<string, string> = {}
  const name = f.name ?? ''
  if (!name) e.name = 'Enter a field name.'
  else if (!NAME_RE.test(name)) e.name = 'Start with a letter; letters, numbers and _ only (max 40).'
  else if (RESERVED.includes(name)) e.name = `"${name}" is reserved.`
  else if (!f.locked && LOCKED_NAMES.includes(name)) e.name = `"${name}" is reserved for the locked field.`
  else if (ctx.otherNames?.includes(name)) e.name = 'Another field already uses this name.'

  if (!f.label?.trim()) e.label = 'Enter a label.'
  else if (f.label.length > 200) e.label = 'Keep the label under 200 characters.'
  if ((f.placeholder ?? '').length > 200) e.placeholder = 'Keep the placeholder under 200 characters.'
  if ((f.help ?? '').length > 1000) e.help = 'Keep the help text under 1000 characters.'
  if ((f.requiredMessage ?? '').length > 200) e.requiredMessage = 'Keep the message under 200 characters.'

  if (OPTION_TYPES.includes(f.type)) {
    const opts = f.options ?? []
    if (opts.length < 1) e.options = 'Add at least one option.'
    else if (opts.length > 50) e.options = 'Use at most 50 options.'
    else if (opts.some((o) => !o.trim())) e.options = 'Options cannot be empty.'
    else if (opts.some((o) => o.length > 120)) e.options = 'Keep each option under 120 characters.'
  }

  const intIn = (v: unknown, lo: number, hi: number) => v === undefined || v === null || (Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi)
  if (!intIn(f.min, 0, 3000)) e.min = 'Use a whole number from 0 to 3000.'
  if (!intIn(f.max, 1, 3000)) e.max = 'Use a whole number from 1 to 3000.'
  if (!e.min && !e.max && f.min != null && f.max != null && f.min > f.max) e.min = 'Min cannot exceed max.'

  const steps = Math.max(1, ctx.stepCount ?? 1)
  if (!Number.isInteger(f.step) || f.step < 1 || f.step > steps) e.step = 'Pick a step.'
  return e
}

/** All errors for a config, keyed like the server's 422 (fields.{i}.{prop}). */
export function validateConfig(c: AdminFormConfig): Record<string, string> {
  const e: Record<string, string> = {}
  if (!c.title?.trim()) e.title = 'Enter a title.'
  else if (c.title.length > 120) e.title = 'Keep the title under 120 characters.'
  if (!c.submitLabel?.trim()) e.submitLabel = 'Enter a submit label.'
  else if (c.submitLabel.length > 60) e.submitLabel = 'Keep the submit label under 60 characters.'
  if ((c.successMessage ?? '').length > 1000) e.successMessage = 'Keep the message under 1000 characters.'
  if (c.redirect && (c.redirect.length > 300 || !REDIRECT_RE.test(c.redirect))) {
    e.redirect = 'Use a path on this site, like /thank-you (no domain).'
  }
  if (c.steps.length < 1) e.steps = 'Add at least one step.'
  if (c.steps.length > 10) e.steps = 'Use at most 10 steps.'
  c.steps.forEach((s, i) => {
    if (!s.title?.trim()) e[`steps.${i}.title`] = 'Enter a step title.'
    else if (s.title.length > 120) e[`steps.${i}.title`] = 'Keep the step title under 120 characters.'
    if ((s.submitLabel ?? '').length > 60) e[`steps.${i}.submitLabel`] = 'Keep it under 60 characters.'
  })
  if (c.fields.length > 40) e.fields = 'Use at most 40 fields.'
  const names = c.fields.map((f) => f.name)
  c.fields.forEach((f, i) => {
    const otherNames = names.filter((_, j) => j !== i)
    for (const [k, v] of Object.entries(validateField(f, { stepCount: c.steps.length, otherNames }))) e[`fields.${i}.${k}`] = v
  })
  if (c.notifyEmails.length > 20) e.notifyEmails = 'Use at most 20 addresses.'
  const bad = c.notifyEmails.find((m) => !EMAIL_RE.test(m))
  if (bad) e.notifyEmails = `"${bad}" is not a valid email address.`
  if (c.autoReply.subject.length > 200) e['autoReply.subject'] = 'Keep the subject under 200 characters.'
  if (c.autoReply.body.length > 5000) e['autoReply.body'] = 'Keep the message under 5000 characters.'
  return e
}

/** A field name from a label: "Work email" → "workEmail"; unique against `taken`. */
export function nameFromLabel(label: string, taken: string[] = []): string {
  const words = label
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean)
  let base = words.map((w, i) => (i === 0 ? w.toLowerCase() : w[0]!.toUpperCase() + w.slice(1).toLowerCase())).join('')
  base = base.replace(/^[0-9]+/, '').slice(0, 36) || 'field'
  if (RESERVED.includes(base)) base = `${base}Field`
  let name = base
  for (let n = 2; taken.includes(name); n++) name = `${base}${n}`
  return name
}

/** The server's 422 field errors for field index i, keyed by property. */
export function fieldErrorsAt(errors: Record<string, string>, i: number): Record<string, string> {
  const prefix = `fields.${i}.`
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(errors)) {
    if (k.startsWith(prefix)) out[k.slice(prefix.length).split('.')[0]!] ??= v
  }
  return out
}

/** Defaults for a newly added field. */
export function newField(step: number, taken: string[]): FormField {
  return { name: nameFromLabel('New field', taken), type: 'text', label: 'New field', required: false, visible: true, width: 'full', step }
}
