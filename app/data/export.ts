import { z } from 'zod'
import type { SiteExport, VersionedForm } from '~/types/forms'
import raw from './generated/site-export.json'

const field = z.object({
  name: z.string(),
  type: z.enum(['text', 'email', 'tel', 'url', 'textarea', 'select', 'multiselect', 'checkbox', 'radio']),
  label: z.string(),
  placeholder: z.string().optional(),
  help: z.string().optional(),
  required: z.boolean(),
  visible: z.boolean(),
  width: z.enum(['full', 'half']),
  options: z.array(z.string()).optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  step: z.number().int().min(1),
  autocomplete: z.string().optional(),
  requiredMessage: z.string().optional(),
  locked: z.boolean().optional(),
})

const form = z.object({
  key: z.string(),
  title: z.string(),
  submitLabel: z.string(),
  successMessage: z.string().nullable(),
  redirect: z.string().optional(),
  steps: z.array(z.object({ title: z.string(), submitLabel: z.string().optional() })).min(1),
  fields: z.array(field),
  version: z.number().int().min(1),
})

const schema = z.object({
  schema: z.literal(1),
  generatedAt: z.string().optional(),
  settings: z.object({ siteName: z.string().optional(), turnstileSiteKey: z.string().optional(), apiBase: z.string().optional() }).default({}),
  forms: z.record(z.string(), form),
})

/** Validated at build time: an invalid export fails the build. */
export const siteExport = schema.parse(raw) as SiteExport

export function getForm(key: string): VersionedForm {
  const f = siteExport.forms[key]
  if (!f) throw new Error(`Form "${key}" is missing from the site export`)
  return f
}
