import { describe, expect, it } from 'vitest'
import type { AdminFormConfig } from '~/types/forms'
import { fieldErrorsAt, nameFromLabel, validateConfig } from '~/utils/formRules'
import { percentChange, relativeTime } from '~/utils/time'
import { replyHref, safeHttpUrl } from '~/utils/submission'

const base: AdminFormConfig = {
  key: 'contact', title: 'Contact', submitLabel: 'Send', successMessage: 'Thanks', steps: [{ title: 'One' }],
  fields: [
    { name: 'email', type: 'email', label: 'Email', required: true, visible: true, width: 'full', step: 1, locked: true },
    { name: 'consent', type: 'checkbox', label: 'Consent', required: true, visible: true, width: 'full', step: 1, locked: true },
  ],
  notifyChannels: [], notifyEmails: [], autoReply: { enabled: false, subject: '', body: '' },
}

describe('formRules (mirror of FormSchema)', () => {
  it('derives camelCase names from labels, unique and never reserved', () => {
    expect(nameFromLabel('Phone')).toBe('phone')
    expect(nameFromLabel('Work email address')).toBe('workEmailAddress')
    expect(nameFromLabel('Phone', ['phone'])).toBe('phone2')
    expect(nameFromLabel('Website')).toBe('websiteField')
    expect(nameFromLabel('2nd choice')).toBe('ndChoice')
    expect(nameFromLabel('!!!')).toBe('field')
  })

  it('accepts a valid config', () => {
    expect(validateConfig(base)).toEqual({})
  })

  it('flags reserved/duplicate/invalid names, same-site redirect, step range and emails', () => {
    const c: AdminFormConfig = {
      ...base,
      redirect: 'https://evil.example/x',
      notifyEmails: ['not-an-email'],
      fields: [
        ...base.fields,
        { name: 'page', type: 'text', label: 'Page', required: false, visible: true, width: 'full', step: 1 },
        { name: 'email', type: 'text', label: 'Dup', required: false, visible: true, width: 'full', step: 2 },
        { name: '9bad', type: 'select', label: '', required: false, visible: true, width: 'full', step: 1, options: [], min: 5, max: 2 },
      ],
    }
    const e = validateConfig(c)
    expect(e.redirect).toMatch(/path on this site/)
    expect(e.notifyEmails).toMatch(/not a valid email/)
    expect(e['fields.2.name']).toMatch(/reserved/)
    expect(e['fields.3.name']).toMatch(/already uses/)
    expect(e['fields.3.step']).toBeDefined()
    expect(e['fields.4.name']).toBeDefined()
    expect(e['fields.4.label']).toBeDefined()
    expect(e['fields.4.options']).toBe('Add at least one option.')
    expect(e['fields.4.min']).toBe('Min cannot exceed max.')
    expect(validateConfig({ ...base, redirect: '//evil.example' }).redirect).toBeDefined()
    expect(validateConfig({ ...base, redirect: '/thank-you?x=1' }).redirect).toBeUndefined()
  })

  it('maps server 422 keys back to a field by index', () => {
    expect(fieldErrorsAt({ 'fields.1.label': 'L', 'fields.1.options.0': 'O', 'fields.10.name': 'N', title: 'T' }, 1)).toEqual({ label: 'L', options: 'O' })
  })
})

describe('time and link helpers', () => {
  const now = Date.parse('2026-12-13T12:00:00Z')
  it('relativeTime', () => {
    expect(relativeTime('2026-12-13T11:59:50Z', now)).toBe('just now')
    expect(relativeTime('2026-12-13T11:55:00Z', now)).toBe('5 min ago')
    expect(relativeTime('2026-12-13T09:00:00Z', now)).toBe('3 h ago')
    expect(relativeTime('2026-12-11T12:00:00Z', now)).toBe('2 days ago')
    expect(relativeTime(null, now)).toBe('')
  })
  it('percentChange', () => {
    expect(percentChange(12, 8)).toBe(50)
    expect(percentChange(4, 8)).toBe(-50)
    expect(percentChange(3, 0)).toBeNull()
  })
  it('only plain addresses get a mailto link and only http(s) pages get a link', () => {
    expect(replyHref('lead@example.com', 'Re: hi')).toBe('mailto:lead@example.com?subject=Re%3A%20hi')
    expect(replyHref('a@b.com?bcc=x@y.com', 's')).toBeNull()
    expect(replyHref('javascript:alert(1)//@x.com', 's')).toBeNull()
    expect(safeHttpUrl('https://hiveecommerce.com/contact')).toBe('https://hiveecommerce.com/contact')
    expect(safeHttpUrl('javascript:alert(1)')).toBeNull()
    expect(safeHttpUrl('not a url')).toBeNull()
  })
})
