import { describe, expect, it } from 'vitest'
import { channelPayload, configError, draftFrom, emptyDraft, parseList, secretProblems, type Channel } from '~/utils/channels'

const smtp: Channel = {
  id: 1, type: 'smtp', name: 'Sales inbox', enabled: true,
  config: { host: 'smtp.example.com', port: 587, encryption: 'tls', username: 'mailer', password: '••••3456', from_address: 'noreply@example.com', from_name: 'Hive', to: ['a@example.com', 'b@example.com'] },
  events: ['submission.created'], forms: ['contact'], is_default_mailer: true, created_at: '2026-12-01T10:00:00+00:00',
}

describe('parseList', () => {
  it('splits on commas, semicolons and whitespace and drops blanks', () => {
    expect(parseList(' a@x.com, b@x.com;\nc@x.com  ,, ')).toEqual(['a@x.com', 'b@x.com', 'c@x.com'])
    expect(parseList('')).toEqual([])
  })
})

describe('channel payload', () => {
  it('a new SMTP channel sends type, a `to` array, a numeric port and events', () => {
    const d = emptyDraft('smtp')
    d.name = 'Leads'
    Object.assign(d.config, { host: 'smtp.x.com', port: '465', encryption: 'ssl', from_address: 'no@x.com', to: 'a@x.com, b@x.com', password: 'hunter22secret' })
    const body = channelPayload(d)
    expect(body.type).toBe('smtp')
    expect(body.config.to).toEqual(['a@x.com', 'b@x.com'])
    expect(body.config.port).toBe(465)
    expect(body.config.password).toBe('hunter22secret')
    expect(body.events).toEqual(['submission.created'])
    expect(body.forms).toBeNull() // all forms
    expect(body.config.username).toBeNull() // empty optional → null
  })

  it('editing without touching a secret sends the masked value back unchanged; no type on PATCH', () => {
    const d = draftFrom(smtp)
    expect(d.config.password).toBe('••••3456')
    expect(d.config.to).toBe('a@example.com\nb@example.com')
    d.name = 'Renamed'
    const body = channelPayload(d, smtp)
    expect(body.type).toBeUndefined()
    expect(body.config.password).toBe('••••3456')
    expect(body.name).toBe('Renamed')
    expect(body.forms).toEqual(['contact'])
    expect(body.is_default_mailer).toBe(true)
  })

  it('a replaced secret is sent as typed', () => {
    const d = draftFrom(smtp)
    d.config.password = 'new-password-1'
    expect(channelPayload(d, smtp).config.password).toBe('new-password-1')
  })

  it('a partly edited mask is a problem (the API would silently keep the old secret)', () => {
    const d = draftFrom(smtp)
    d.config.password = '••••3456x'
    expect(secretProblems(d, smtp)).toEqual({ 'config.password': 'Type the whole new value, or leave the saved value unchanged.' })
    d.config.password = '••••3456'
    expect(secretProblems(d, smtp)).toEqual({})
    // creating: a typed value that looks like a mask is never accepted as a secret
    const n = emptyDraft('telegram')
    n.config.bot_token = '••••abcd'
    expect(Object.keys(secretProblems(n))).toEqual(['config.bot_token'])
  })

  it('Telegram chat_id is sent as a trimmed string (numbers are fine)', () => {
    const d = emptyDraft('telegram')
    d.name = 'TG'
    d.config.bot_token = '123:abc'
    d.config.chat_id = ' -1001234567890 '
    const body = channelPayload(d)
    expect(body.config.chat_id).toBe('-1001234567890')
  })

  it('non-SMTP channels never send is_default_mailer; specific forms send the keys', () => {
    const d = emptyDraft('slack')
    d.name = 'Slack'
    d.config.webhook_url = 'https://hooks.slack.com/services/x'
    d.allForms = false
    d.forms = ['contact', 'growth-audit']
    const body = channelPayload(d)
    expect(body).not.toHaveProperty('is_default_mailer')
    expect(body.forms).toEqual(['contact', 'growth-audit'])
    expect(Object.keys(body.config)).toEqual(['webhook_url'])
  })

  it('draftFrom tolerates a missing config key and a null forms list', () => {
    const d = draftFrom({ ...smtp, forms: null, config: { host: 'h' } })
    expect(d.allForms).toBe(true)
    expect(d.config.to).toBe('')
    expect(d.config.port).toBe('')
  })
})

describe('configError', () => {
  it('finds the error for a key or any of its array items', () => {
    const errs = { 'config.to.1': 'The config.to.1 field must be a valid email address.', 'config.host': 'Host is required.' }
    expect(configError(errs, 'host')).toBe('Host is required.')
    expect(configError(errs, 'to')).toBe('The config.to.1 field must be a valid email address.')
    expect(configError(errs, 'port')).toBe('')
  })
})
