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

export type VersionedForm = FormConfig & { version: number }

export interface SiteExport {
  schema: 1
  generatedAt?: string
  settings: { siteName?: string; turnstileSiteKey?: string; apiBase?: string }
  forms: Record<string, VersionedForm>
}
