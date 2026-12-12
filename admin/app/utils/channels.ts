// Notification channels (backend NotificationChannelController / NotificationChannel model).
// Secret config values come back masked as "••••" + last 4. A PATCH that sends the mask back (or
// any value starting with "••••") keeps the stored secret, so the form shows the mask and sends it
// unchanged unless the user replaces the whole value.

export const CHANNEL_TYPES = ['smtp', 'slack', 'telegram', 'webhook'] as const
export type ChannelType = (typeof CHANNEL_TYPES)[number]

export const TYPE_LABELS: Record<ChannelType, string> = { smtp: 'Email (SMTP)', slack: 'Slack', telegram: 'Telegram', webhook: 'Webhook' }

export const CHANNEL_EVENTS = [
  { value: 'submission.created', label: 'New submission' },
  { value: 'deploy.failed', label: 'Site publish failed' },
  { value: 'deploy.succeeded', label: 'Site published' },
  { value: 'login.new_device', label: 'Sign-in from a new device' },
] as const

export const MASK = '••••'
export const SECRET_KEYS = ['password', 'bot_token', 'secret', 'webhook_url', 'url'] as const

export interface Channel {
  id: number
  type: ChannelType
  name: string
  enabled: boolean
  config: Record<string, unknown>
  events: string[]
  /** null = every form. */
  forms: string[] | null
  is_default_mailer: boolean
  created_at: string | null
}

export interface ConfigField {
  key: string
  label: string
  kind: 'text' | 'email' | 'number' | 'select' | 'secret' | 'list'
  required?: boolean
  options?: string[]
  help?: string
  placeholder?: string
  initial?: string
}

/** Mirrors NotificationChannelController::CONFIG_RULES. */
export const CONFIG_FIELDS: Record<ChannelType, ConfigField[]> = {
  smtp: [
    { key: 'host', label: 'Host', kind: 'text', required: true, placeholder: 'smtp.example.com' },
    { key: 'port', label: 'Port', kind: 'number', required: true, initial: '587' },
    { key: 'encryption', label: 'Encryption', kind: 'select', required: true, options: ['tls', 'ssl', 'none'], initial: 'tls' },
    { key: 'username', label: 'Username', kind: 'text' },
    { key: 'password', label: 'Password', kind: 'secret' },
    { key: 'from_address', label: 'From address', kind: 'email', required: true },
    { key: 'from_name', label: 'From name', kind: 'text' },
    { key: 'to', label: 'Recipients', kind: 'list', required: true, help: 'Up to 20 addresses, separated by commas or new lines.' },
  ],
  slack: [
    { key: 'webhook_url', label: 'Webhook URL', kind: 'secret', required: true, placeholder: 'https://hooks.slack.com/services/…', help: 'An incoming-webhook URL (https).' },
  ],
  telegram: [
    { key: 'bot_token', label: 'Bot token', kind: 'secret', required: true },
    { key: 'chat_id', label: 'Chat ID', kind: 'text', required: true, placeholder: '-1001234567890', help: 'The numeric chat or channel ID.' },
  ],
  webhook: [
    { key: 'url', label: 'URL', kind: 'secret', required: true, placeholder: 'https://example.com/hooks/hive' },
    { key: 'secret', label: 'Signing secret', kind: 'secret', help: 'Optional. Used to sign each request.' },
  ],
}

export interface ChannelDraft {
  type: ChannelType
  name: string
  enabled: boolean
  events: string[]
  allForms: boolean
  forms: string[]
  isDefaultMailer: boolean
  /** Every config value as the text in its input (lists one per line). */
  config: Record<string, string>
}

export function parseList(text: string): string[] {
  return text.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean)
}

export function emptyDraft(type: ChannelType): ChannelDraft {
  return {
    type, name: '', enabled: true, events: ['submission.created'], allForms: true, forms: [], isDefaultMailer: false,
    config: Object.fromEntries(CONFIG_FIELDS[type].map((f) => [f.key, f.initial ?? ''])),
  }
}

function asText(v: unknown, kind: ConfigField['kind']): string {
  if (v === null || v === undefined) return ''
  if (kind === 'list') return Array.isArray(v) ? v.map(String).join('\n') : String(v)
  return typeof v === 'object' ? '' : String(v)
}

/** The edit form for a stored channel. Secrets hold their mask until the user replaces them. */
export function draftFrom(c: Channel): ChannelDraft {
  return {
    type: c.type,
    name: c.name,
    enabled: c.enabled,
    events: [...(c.events ?? [])],
    allForms: c.forms === null || c.forms === undefined,
    forms: [...(c.forms ?? [])],
    isDefaultMailer: !!c.is_default_mailer,
    config: Object.fromEntries(CONFIG_FIELDS[c.type].map((f) => [f.key, asText(c.config?.[f.key], f.kind)])),
  }
}

const isSecret = (key: string) => (SECRET_KEYS as readonly string[]).includes(key)
const stored = (original: Channel | undefined, key: string) => {
  const v = original?.config?.[key]
  return typeof v === 'string' ? v : ''
}

/**
 * Client-side check the API cannot make: a value starting with "••••" is ignored by the PATCH, so a
 * mask the user typed into (or pasted) would silently keep the old secret. Only the untouched mask is fine.
 */
export function secretProblems(d: ChannelDraft, original?: Channel): Record<string, string> {
  const out: Record<string, string> = {}
  for (const f of CONFIG_FIELDS[d.type]) {
    if (!isSecret(f.key)) continue
    const v = d.config[f.key] ?? ''
    if (v.startsWith(MASK) && v !== stored(original, f.key)) {
      out[`config.${f.key}`] = 'Type the whole new value, or leave the saved value unchanged.'
    }
  }
  return out
}

export interface ChannelBody {
  type?: ChannelType
  name: string
  enabled: boolean
  events: string[]
  forms: string[] | null
  is_default_mailer?: boolean
  config: Record<string, unknown>
}

/** POST (no `original`) or PATCH body. Only the type's own config keys are sent. */
export function channelPayload(d: ChannelDraft, original?: Channel): ChannelBody {
  const config: Record<string, unknown> = {}
  for (const f of CONFIG_FIELDS[d.type]) {
    const raw = d.config[f.key] ?? ''
    if (f.kind === 'list') config[f.key] = parseList(raw)
    else if (f.kind === 'secret') config[f.key] = raw === '' ? null : raw // the mask, unchanged, keeps the stored secret
    else {
      const v = raw.trim()
      if (f.kind === 'number') config[f.key] = /^\d+$/.test(v) ? Number(v) : v === '' ? null : v
      else config[f.key] = v === '' ? null : v
    }
  }
  const body: ChannelBody = {
    name: d.name.trim(),
    enabled: d.enabled,
    events: CHANNEL_EVENTS.map((e) => e.value).filter((e) => d.events.includes(e)),
    forms: d.allForms ? null : [...d.forms],
    config,
  }
  if (!original) body.type = d.type
  if (d.type === 'smtp') body.is_default_mailer = d.isDefaultMailer
  return body
}

/** The 422 message for a config key, including its array items (config.to.1). */
export function configError(errors: Record<string, string>, key: string): string {
  const exact = errors[`config.${key}`]
  if (exact) return exact
  const item = Object.keys(errors).find((k) => k.startsWith(`config.${key}.`))
  return item ? errors[item]! : ''
}

/** Non-secret one-line description of where a channel sends. */
export function channelTarget(c: Channel): string {
  const cfg = c.config ?? {}
  if (c.type === 'smtp') return Array.isArray(cfg.to) ? cfg.to.map(String).join(', ') : ''
  if (c.type === 'telegram') return cfg.chat_id ? `Chat ${String(cfg.chat_id)}` : ''
  return ''
}
