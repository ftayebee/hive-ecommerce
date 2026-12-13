<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import { FIELD_TYPES, LENGTH_TYPES, OPTION_TYPES, type FormField, type FormFieldType } from '~/types/forms'
import { isLocked, nameFromLabel, validateField } from '~/utils/formRules'

/**
 * Edits one form field. Emits a new object on every change (never mutates the prop).
 * Locked fields (email, consent) cannot change type/name or be made optional, hidden or deleted.
 * The name follows the label until it is edited by hand, and is fixed once the field is published.
 */
const props = withDefaults(defineProps<{
  modelValue: FormField
  stepCount?: number
  /** The field exists in the published config: renaming would orphan stored submissions. */
  nameLocked?: boolean
  otherNames?: string[]
  /** The server's 422 messages for this field, keyed by property. */
  serverErrors?: Record<string, string>
}>(), { stepCount: 1, nameLocked: false, otherNames: () => [], serverErrors: () => ({}) })

const emit = defineEmits<{ 'update:modelValue': [FormField]; delete: [] }>()

const id = useId()
const f = computed(() => props.modelValue)
const locked = computed(() => isLocked(f.value))
const hasOptions = computed(() => OPTION_TYPES.includes(f.value.type))
const hasLength = computed(() => LENGTH_TYPES.includes(f.value.type))
const clientErrors = computed(() => validateField(f.value, { stepCount: props.stepCount, otherNames: props.otherNames }))
/** Client errors first (they reflect the current value), then whatever the server said last. */
const err = (k: string) => clientErrors.value[k] ?? props.serverErrors[k] ?? ''

function update(patch: Partial<FormField>) {
  const next: Record<string, unknown> = { ...f.value, ...patch }
  for (const k of Object.keys(next)) if (next[k] === undefined || next[k] === '') delete next[k]
  // label/name/type/etc. are required by the schema even when empty: keep them as strings
  next.label ??= ''
  next.name ??= ''
  emit('update:modelValue', next as unknown as FormField)
}

function setLabel(label: string) {
  const patch: Partial<FormField> = { label }
  // The name follows the label while it still looks auto-generated and the field is unpublished.
  if (!props.nameLocked && !locked.value && f.value.name === nameFromLabel(f.value.label, props.otherNames)) {
    patch.name = nameFromLabel(label, props.otherNames)
  }
  update(patch)
}

function setType(type: FormFieldType) {
  const patch: Partial<FormField> = { type }
  patch.options = OPTION_TYPES.includes(type) ? [...(f.value.options ?? [])] : undefined
  if (!LENGTH_TYPES.includes(type)) Object.assign(patch, { min: undefined, max: undefined })
  if (type === 'checkbox') patch.placeholder = undefined
  update(patch)
}

const toInt = (v: string) => (v.trim() === '' ? undefined : Number(v))

const newOption = ref('')
function setOption(i: number, v: string) {
  const options = [...(f.value.options ?? [])]
  options[i] = v
  update({ options })
}
function removeOption(i: number) {
  update({ options: (f.value.options ?? []).filter((_, j) => j !== i) })
}
function moveOption(i: number, d: -1 | 1) {
  const options = [...(f.value.options ?? [])]
  const j = i + d
  if (j < 0 || j >= options.length) return
  ;[options[i], options[j]] = [options[j]!, options[i]!]
  update({ options })
}
function addOption() {
  const v = newOption.value.trim()
  if (!v) return
  update({ options: [...(f.value.options ?? []), v] })
  newOption.value = ''
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between gap-3">
      <p class="hx-eyebrow">
        Field
        <span v-if="locked" class="hx-chip !py-0.5 !text-[.7rem] !normal-case !tracking-normal" title="Every form needs this field">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" class="inline"><path fill="currentColor" d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z" /></svg>
          Locked
        </span>
      </p>
      <button type="button" class="hx-btn-ghost !px-3 !py-1.5 !text-xs" data-test="delete-field" :disabled="locked" @click="emit('delete')">
        Delete field
      </button>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div class="sm:col-span-2">
        <label :for="`${id}-label`" class="hx-label">Label</label>
        <input :id="`${id}-label`" class="hx-input" :value="f.label" :aria-invalid="!!err('label')" :aria-describedby="err('label') ? `${id}-label-e` : undefined" @input="setLabel(($event.target as HTMLInputElement).value)">
        <p v-if="err('label')" :id="`${id}-label-e`" class="text-danger mt-1 text-xs">{{ err('label') }}</p>
      </div>

      <div>
        <label :for="`${id}-type`" class="hx-label">Type</label>
        <select :id="`${id}-type`" class="hx-input" data-test="field-type" :value="f.type" :disabled="locked" @change="setType(($event.target as HTMLSelectElement).value as FormFieldType)">
          <option v-for="t in FIELD_TYPES" :key="t.value" :value="t.value">{{ t.label }}</option>
        </select>
      </div>

      <div>
        <label :for="`${id}-name`" class="hx-label">Name</label>
        <input
          :id="`${id}-name`" class="hx-input font-mono !text-sm" data-test="field-name" :value="f.name" spellcheck="false" autocomplete="off"
          :disabled="locked || nameLocked" :aria-invalid="!!err('name')" :aria-describedby="`${id}-name-h`"
          @input="update({ name: ($event.target as HTMLInputElement).value })"
        >
        <p :id="`${id}-name-h`" class="mt-1 text-xs" :class="err('name') ? 'text-danger' : 'text-slate'">
          {{ err('name') || (nameLocked || locked ? 'Fixed once published: stored leads use it.' : 'Used in exports and integrations.') }}
        </p>
      </div>

      <div v-if="f.type !== 'checkbox'" class="sm:col-span-2">
        <label :for="`${id}-ph`" class="hx-label">Placeholder</label>
        <input :id="`${id}-ph`" class="hx-input" :value="f.placeholder ?? ''" :aria-invalid="!!err('placeholder')" @input="update({ placeholder: ($event.target as HTMLInputElement).value })">
        <p v-if="err('placeholder')" class="text-danger mt-1 text-xs">{{ err('placeholder') }}</p>
      </div>

      <div class="sm:col-span-2">
        <label :for="`${id}-help`" class="hx-label">Help text</label>
        <textarea :id="`${id}-help`" rows="2" class="hx-input" :value="f.help ?? ''" :aria-invalid="!!err('help')" @input="update({ help: ($event.target as HTMLTextAreaElement).value })" />
        <p v-if="err('help')" class="text-danger mt-1 text-xs">{{ err('help') }}</p>
      </div>

      <div>
        <label :for="`${id}-width`" class="hx-label">Width</label>
        <select :id="`${id}-width`" class="hx-input" :value="f.width" @change="update({ width: ($event.target as HTMLSelectElement).value as 'full' | 'half' })">
          <option value="full">Full row</option>
          <option value="half">Half row</option>
        </select>
      </div>

      <div v-if="stepCount > 1">
        <label :for="`${id}-step`" class="hx-label">Step</label>
        <select :id="`${id}-step`" class="hx-input" :value="f.step" :aria-invalid="!!err('step')" @change="update({ step: Number(($event.target as HTMLSelectElement).value) })">
          <option v-for="n in stepCount" :key="n" :value="n">Step {{ n }}</option>
        </select>
        <p v-if="err('step')" class="text-danger mt-1 text-xs">{{ err('step') }}</p>
      </div>

      <template v-if="hasLength">
        <div>
          <label :for="`${id}-min`" class="hx-label">Min length</label>
          <input :id="`${id}-min`" type="number" min="0" max="3000" step="1" class="hx-input" :value="f.min ?? ''" :aria-invalid="!!err('min')" @input="update({ min: toInt(($event.target as HTMLInputElement).value) })">
          <p v-if="err('min')" class="text-danger mt-1 text-xs">{{ err('min') }}</p>
        </div>
        <div>
          <label :for="`${id}-max`" class="hx-label">Max length</label>
          <input :id="`${id}-max`" type="number" min="1" max="3000" step="1" class="hx-input" :value="f.max ?? ''" :aria-invalid="!!err('max')" @input="update({ max: toInt(($event.target as HTMLInputElement).value) })">
          <p v-if="err('max')" class="text-danger mt-1 text-xs">{{ err('max') }}</p>
        </div>
      </template>
    </div>

    <div class="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <label class="flex items-center gap-2">
        <input type="checkbox" class="accent-[var(--color-leaf)]" data-test="field-required" :checked="f.required" :disabled="locked" @change="update({ required: ($event.target as HTMLInputElement).checked })">
        Required
      </label>
      <label class="flex items-center gap-2">
        <input type="checkbox" class="accent-[var(--color-leaf)]" data-test="field-visible" :checked="f.visible" :disabled="locked" @change="update({ visible: ($event.target as HTMLInputElement).checked })">
        Visible on the site
      </label>
    </div>

    <div v-if="f.required">
      <label :for="`${id}-rm`" class="hx-label">Message when left empty <span class="text-slate font-normal">(optional)</span></label>
      <input :id="`${id}-rm`" class="hx-input" :value="f.requiredMessage ?? ''" :placeholder="`Please enter your ${f.label.toLowerCase()}.`" :aria-invalid="!!err('requiredMessage')" @input="update({ requiredMessage: ($event.target as HTMLInputElement).value })">
      <p v-if="err('requiredMessage')" class="text-danger mt-1 text-xs">{{ err('requiredMessage') }}</p>
    </div>

    <fieldset v-if="hasOptions" data-test="options-editor" class="border-line rounded-xl border p-4">
      <legend class="hx-label px-1">Options</legend>
      <ol class="space-y-2">
        <li v-for="(opt, i) in f.options ?? []" :key="i" class="flex items-center gap-2">
          <input class="hx-input !py-1.5" :value="opt" :aria-label="`Option ${i + 1}`" @input="setOption(i, ($event.target as HTMLInputElement).value)">
          <button type="button" class="hx-btn-ghost !px-2 !py-1 !text-xs" :aria-label="`Move option ${i + 1} up`" :disabled="i === 0" @click="moveOption(i, -1)">↑</button>
          <button type="button" class="hx-btn-ghost !px-2 !py-1 !text-xs" :aria-label="`Move option ${i + 1} down`" :disabled="i === (f.options?.length ?? 0) - 1" @click="moveOption(i, 1)">↓</button>
          <button type="button" class="hx-btn-ghost !px-2 !py-1 !text-xs" :aria-label="`Remove option ${i + 1}`" @click="removeOption(i)">✕</button>
        </li>
      </ol>
      <div class="mt-3 flex gap-2">
        <input v-model="newOption" class="hx-input !py-1.5" aria-label="New option" placeholder="Add an option" @keydown.enter.prevent="addOption">
        <button type="button" class="hx-btn-ghost shrink-0" :disabled="!newOption.trim()" @click="addOption">Add option</button>
      </div>
      <p v-if="err('options')" role="alert" class="text-danger mt-2 text-xs">{{ err('options') }}</p>
    </fieldset>
  </div>
</template>
