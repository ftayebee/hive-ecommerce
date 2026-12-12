// Same FormField / FormConfig as the site (app/types/forms.ts, Task 4), plus the admin-only
// settings the export omits (notify channels / emails, auto-reply). Mirrors backend FormSchema.

/**
 * Client-only identity of a field in the editor (selection, list keys, lock identity across renames).
 * A symbol key: copied by object spread, ignored by JSON, so it never reaches the API or `dirty`.
 */
export const FIELD_ID: unique symbol = Symbol('fieldId')

export type FormFieldType = 'text' | 'email' | 'tel' | 'url' | 'textarea' | 'select' | 'multiselect' | 'checkbox' | 'radio'

export interface FormField {
  name: string
  type: FormFieldType
  label: string
  placeholder?: string
  help?: string
  required: boolean
  visible: boolean
  width: 'full' | 'half'
  options?: string[]
  min?: number
  max?: number
  step: number
  autocomplete?: string
  requiredMessage?: string
  locked?: boolean
  [FIELD_ID]?: string
}

export interface FormStep { title: string; submitLabel?: string }

export interface FormConfig {
  key: string
  title: string
  submitLabel: string
  successMessage: string | null
  redirect?: string
  steps: FormStep[]
  fields: FormField[]
}

export interface AutoReply { enabled: boolean; subject: string; body: string }

/** The full config the admin edits (GET /v1/forms/{key} published/draft). */
export interface AdminFormConfig extends FormConfig {
  notifyChannels: number[]
  notifyEmails: string[]
  autoReply: AutoReply
}

export interface Revision { id: number; version: number; createdAt: string | null; user: string | null }

/** GET /v1/forms/{key} (FormResource). */
export interface DraftResource<T> {
  key: string
  builtIn?: boolean
  published: T | null
  draft: T | null
  publishedVersion: number
  publishedAt: string | null
  revisions: Revision[]
}

/** GET /v1/forms row (FormResource::summary). */
export interface FormSummary {
  key: string
  title: string
  builtIn: boolean
  hasDraft: boolean
  publishedAt: string | null
  updatedBy: string | null
}

/** GET /v1/drafts row. */
export interface PendingDraft {
  type: string
  key: string
  title: string
  draftUpdatedAt: string | null
  draftUpdatedBy: string | null
}

export const FIELD_TYPES: { value: FormFieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'tel', label: 'Phone' },
  { value: 'url', label: 'URL' },
  { value: 'textarea', label: 'Paragraph' },
  { value: 'select', label: 'Dropdown' },
  { value: 'multiselect', label: 'Multi-select' },
  { value: 'radio', label: 'Radio buttons' },
  { value: 'checkbox', label: 'Checkbox' },
]

export const OPTION_TYPES: FormFieldType[] = ['select', 'multiselect', 'radio']
export const LENGTH_TYPES: FormFieldType[] = ['text', 'email', 'tel', 'url', 'textarea']
