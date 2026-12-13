import { describe, expect, it } from 'vitest'
import type { AdminFormConfig } from '~/types/forms'
import { FIELD_ID, fieldErrorsAt, isLocked, nameFromLabel, removeStep, validateConfig, validateField, withFieldIds } from '~/utils/formRules'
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
    expect(e['fields.3.name']).toMatch(/reserved for the locked field/) // a new field cannot become a second "email"
    const dup = validateConfig({ ...base, fields: [...base.fields, { name: 'phone', type: 'tel', label: 'P', required: false, visible: true, width: 'full', step: 1 }, { name: 'phone', type: 'tel', label: 'Q', required: false, visible: true, width: 'full', step: 1 }] })
    expect(dup['fields.3.name']).toMatch(/already uses/)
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

describe('locking, step removal and client ids', () => {
  const text = { type: 'text', required: false, visible: true, width: 'full' } as const
  it('locking follows the locked flag, not the current name; a new field may not take a locked name', () => {
    const fresh = { ...text, name: 'email', label: 'Other', step: 1 }
    expect(isLocked(fresh)).toBe(false)
    expect(validateField(fresh).name).toMatch(/reserved for the locked/)
    expect(validateField({ ...fresh, name: 'consent' }).name).toMatch(/reserved for the locked/)
    expect(validateField({ ...fresh, locked: true }).name).toBeUndefined()
    expect(isLocked({ name: 'email', locked: true })).toBe(true)
  })

  it('requiredMessage and step labels have client max lengths', () => {
    expect(validateField({ ...text, name: 'a', label: 'A', step: 1, required: true, requiredMessage: 'x'.repeat(201) }).requiredMessage).toBeDefined()
    const e = validateConfig({ ...base, steps: [{ title: 'x'.repeat(121), submitLabel: 'y'.repeat(61) }] })
    expect(e['steps.0.title']).toBeDefined()
    expect(e['steps.0.submitLabel']).toBeDefined()
  })

  it('removing a step moves its fields to the previous step (or step 1) and shifts later ones', () => {
    const c: AdminFormConfig = {
      ...base,
      steps: [{ title: 'A' }, { title: 'B' }, { title: 'C' }],
      fields: [
        { ...text, name: 'a', label: 'A', step: 1 },
        { ...text, name: 'b', label: 'B', step: 2 },
        { ...text, name: 'c', label: 'C', step: 3 },
      ],
    }
    const mid = removeStep(c, 1)
    expect(mid.steps.map((s) => s.title)).toEqual(['A', 'C'])
    expect(mid.fields.map((f) => [f.name, f.step])).toEqual([['a', 1], ['b', 1], ['c', 2]])
    const first = removeStep(c, 0)
    expect(first.fields.map((f) => [f.name, f.step])).toEqual([['a', 1], ['b', 1], ['c', 2]])
    expect(removeStep({ ...c, steps: [{ title: 'only' }] }, 0).steps).toHaveLength(1)
  })

  it('removing a step keeps the locked consent field in the (new) last step', () => {
    const c: AdminFormConfig = {
      ...base,
      steps: [{ title: 'A' }, { title: 'B' }, { title: 'C' }],
      fields: [
        { ...text, name: 'a', label: 'A', step: 1 },
        { name: 'email', type: 'email', label: 'Email', required: true, visible: true, width: 'full', step: 1, locked: true },
        { name: 'consent', type: 'checkbox', label: 'Consent', required: true, visible: true, width: 'full', step: 3, locked: true },
      ],
    }
    expect(removeStep(c, 2).fields.find((f) => f.name === 'consent')!.step).toBe(2) // removed the last step
    expect(removeStep(c, 0).fields.find((f) => f.name === 'consent')!.step).toBe(2)
    expect(removeStep(c, 0).fields.find((f) => f.name === 'email')!.step).toBe(1)
    // consent that sat in an earlier step is moved to the last step, like the server's lockedFields()
    const early = { ...c, fields: c.fields.map((f) => (f.name === 'consent' ? { ...f, step: 1 } : f)) }
    expect(removeStep(early, 1).fields.find((f) => f.name === 'consent')!.step).toBe(2)
  })

  it('client ids survive spreads, are not serialized, and are reused by name after a server round-trip', () => {
    const fields = withFieldIds([{ ...text, name: 'a', label: 'A', step: 1 }])
    const id = fields[0]![FIELD_ID]
    expect(id).toBeTruthy()
    expect({ ...fields[0]! }[FIELD_ID]).toBe(id)
    expect(JSON.stringify(fields)).not.toContain(String(id))
    const again = withFieldIds([{ ...text, name: 'a', label: 'A', step: 1 }, { ...text, name: 'b', label: 'B', step: 1 }], fields)
    expect(again[0]![FIELD_ID]).toBe(id)
    expect(again[1]![FIELD_ID]).not.toBe(id)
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
