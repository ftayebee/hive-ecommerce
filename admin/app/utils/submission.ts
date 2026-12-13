import type { Submission } from '~/types/submissions'

/** A visitor value as plain text (arrays joined, booleans Yes/No). */
export function displayValue(v: unknown): string {
  if (v === null || v === undefined) return ''
  if (Array.isArray(v)) return v.map(displayValue).join(', ')
  if (typeof v === 'boolean') return v ? 'Yes' : 'No'
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

export const leadName = (s: Pick<Submission, 'data'>) => displayValue(s.data?.name)
// (data may be null for odd legacy rows; every reader goes through ?. or `?? {}`)
export const leadEmail = (s: Pick<Submission, 'data'>) => displayValue(s.data?.email)

const SAFE_EMAIL = /^[^\s@?&#%<>"'\\/:;,]+@[^\s@?&#%<>"'\\/:;,]+\.[^\s@?&#%<>"'\\/:;,]+$/

/** mailto: link for a visitor address, or null when it does not look like a plain address. */
export function replyHref(email: string, subject: string): string | null {
  if (!SAFE_EMAIL.test(email)) return null
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}

/** Only http(s) page URLs become links (the value comes from the visitor's browser). */
export function safeHttpUrl(v: string | null | undefined): string | null {
  if (!v) return null
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch {
    return null
  }
}

/** Query object without empty values. */
export function cleanQuery(q: Record<string, unknown>): Record<string, string> {
  return Object.fromEntries(Object.entries(q).filter(([, v]) => typeof v === 'string' && v !== '').map(([k, v]) => [k, v as string]))
}
