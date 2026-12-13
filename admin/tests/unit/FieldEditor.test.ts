import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FieldEditor from '~/components/FieldEditor.vue'
import type { FormField } from '~/types/forms'
import { validateField } from '~/utils/formRules'

const email: FormField = { name: 'email', type: 'email', label: 'Email', required: true, visible: true, width: 'half', step: 1, locked: true }
const company: FormField = { name: 'company', type: 'text', label: 'Company', required: false, visible: true, width: 'half', step: 1 }

function editor(field: FormField, extra: Record<string, unknown> = {}) {
  return mount(FieldEditor, {
    props: { modelValue: field, stepCount: 1, nameLocked: false, 'onUpdate:modelValue': () => {}, ...extra },
  })
}

describe('FieldEditor', () => {
  it('locked field: delete, required, visible (and name/type) controls are disabled', () => {
    const w = editor(email, { nameLocked: true })
    expect(w.get('button[data-test="delete-field"]').attributes('disabled')).toBeDefined()
    expect(w.get('input[data-test="field-required"]').attributes('disabled')).toBeDefined()
    expect(w.get('input[data-test="field-visible"]').attributes('disabled')).toBeDefined()
    expect(w.get('select[data-test="field-type"]').attributes('disabled')).toBeDefined()
    expect(w.get('input[data-test="field-name"]').attributes('disabled')).toBeDefined()
    expect(w.text()).toContain('Locked')
  })

  it('an unlocked field has those controls enabled', () => {
    const w = editor(company)
    expect(w.get('button[data-test="delete-field"]').attributes('disabled')).toBeUndefined()
    expect(w.get('input[data-test="field-required"]').attributes('disabled')).toBeUndefined()
    expect(w.get('input[data-test="field-visible"]').attributes('disabled')).toBeUndefined()
  })

  it('switching type to select shows the options editor and requires at least one option', async () => {
    const w = editor(company)
    expect(w.find('[data-test="options-editor"]').exists()).toBe(false)

    await w.get('select[data-test="field-type"]').setValue('select')
    const emitted = w.emitted('update:modelValue')!.at(-1)![0] as FormField
    expect(emitted.type).toBe('select')
    expect(emitted.options).toEqual([])

    await w.setProps({ modelValue: emitted })
    expect(w.find('[data-test="options-editor"]').exists()).toBe(true)
    expect(w.text()).toContain('Add at least one option.')
    expect(validateField(emitted)).toMatchObject({ options: 'Add at least one option.' })
    expect(validateField({ ...emitted, options: ['A'] }).options).toBeUndefined()
  })

  it('shows server errors next to the matching control', () => {
    const w = editor(company, { serverErrors: { label: 'The label field is required.' } })
    expect(w.text()).toContain('The label field is required.')
  })
})
