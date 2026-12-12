<script setup lang="ts">
import { ref, watch } from 'vue'
import draggable from 'vuedraggable'
import { FIELD_TYPES, type FormField, type FormStep } from '~/types/forms'
import { fieldId, isLocked } from '~/utils/formRules'

/**
 * Fields grouped by step. Drag by the handle (also between steps) or use the move buttons;
 * every change emits the whole list in its new order with `step` reassigned from its group.
 */
const props = withDefaults(defineProps<{
  fields: FormField[]
  steps: FormStep[]
  /** Client id (FIELD_ID) of the selected field. */
  selected?: string | null
  /** Client ids of fields with errors (client or server), flagged in the row. */
  invalid?: string[]
}>(), { selected: null, invalid: () => [] })

const emit = defineEmits<{ 'update:fields': [FormField[]]; select: [string] }>()

const groups = ref<FormField[][]>([])
watch(
  () => [props.fields, props.steps.length] as const,
  () => {
    const n = Math.max(1, props.steps.length)
    groups.value = Array.from({ length: n }, (_, i) => props.fields.filter((f) => Math.min(Math.max(f.step, 1), n) === i + 1))
  },
  // deep: the editor replaces fields in place (label/name edits, add, delete) without a new array
  { immediate: true, deep: true },
)

function commit() {
  emit('update:fields', groups.value.flatMap((g, i) => g.map((f) => (f.step === i + 1 ? f : { ...f, step: i + 1 }))))
}

/** Keyboard-accessible reorder: within the step, or across the step boundary. */
function move(gi: number, fi: number, d: -1 | 1) {
  const g = groups.value
  const field = g[gi]![fi]!
  const target = fi + d
  if (target >= 0 && target < g[gi]!.length) {
    g[gi]!.splice(fi, 1)
    g[gi]!.splice(target, 0, field)
  } else if (d === -1 && gi > 0) {
    g[gi]!.splice(fi, 1)
    g[gi - 1]!.push(field)
  } else if (d === 1 && gi < g.length - 1) {
    g[gi]!.splice(fi, 1)
    g[gi + 1]!.unshift(field)
  } else return
  commit()
  // keep focus on the same control after the row moves
  const label = `Move ${field.label} ${d === -1 ? 'up' : 'down'}`
  requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`button[aria-label="${CSS.escape(label)}"]`)?.focus())
}

const canMove = (gi: number, fi: number, d: -1 | 1) =>
  d === -1 ? gi > 0 || fi > 0 : gi < groups.value.length - 1 || fi < groups.value[gi]!.length - 1

function toggleVisible(field: FormField) {
  if (isLocked(field)) return
  emit('update:fields', props.fields.map((f) => (fieldId(f) === fieldId(field) ? { ...f, visible: !f.visible } : f)))
}

const typeLabel = (t: string) => FIELD_TYPES.find((x) => x.value === t)?.label ?? t
</script>

<template>
  <div data-testid="field-list" class="space-y-5">
    <section v-for="(group, gi) in groups" :key="gi" :aria-label="`Step ${gi + 1}`">
      <h3 v-if="steps.length > 1" class="hx-eyebrow mb-2">Step {{ gi + 1 }} · {{ steps[gi]?.title }}</h3>
      <draggable
        :list="group"
        :item-key="fieldId"
        tag="ul"
        group="form-fields"
        handle=".drag-handle"
        :force-fallback="true"
        :animation="150"
        ghost-class="opacity-40"
        class="min-h-12 space-y-1.5"
        @end="commit"
      >
        <template #item="{ element: field, index: fi }">
          <li
            :data-testid="`field-row-${field.name}`"
            class="group flex items-center gap-2 rounded-xl bg-white px-2 py-1.5 shadow-[0_0_0_1px_rgb(19_37_58/.08)] transition-shadow"
            :class="{ '!shadow-[0_0_0_2px_var(--color-leaf)]': fieldId(field) === selected, 'opacity-60': !field.visible }"
          >
            <button type="button" class="drag-handle text-slate cursor-grab touch-none rounded-md px-1.5 py-1 hover:bg-black/5 active:cursor-grabbing" :aria-label="`Drag ${field.label}`" tabindex="-1">
              <svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><g fill="currentColor"><circle cx="2" cy="3" r="1.3" /><circle cx="8" cy="3" r="1.3" /><circle cx="2" cy="8" r="1.3" /><circle cx="8" cy="8" r="1.3" /><circle cx="2" cy="13" r="1.3" /><circle cx="8" cy="13" r="1.3" /></g></svg>
            </button>
            <button type="button" class="min-w-0 flex-1 rounded-md px-1 py-1 text-left" :aria-label="`Edit ${field.label}`" :aria-pressed="fieldId(field) === selected" @click="emit('select', fieldId(field))">
              <span class="text-navy flex items-center gap-1.5 truncate text-sm font-medium">
                <svg v-if="isLocked(field)" viewBox="0 0 16 16" width="12" height="12" class="text-slate shrink-0" role="img" aria-label="Locked"><path fill="currentColor" d="M4 7V5a4 4 0 1 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm2 0h4V5a2 2 0 1 0-4 0v2Z" /></svg>
                <span class="truncate">{{ field.label || '(no label)' }}</span>
                <span v-if="field.required" class="text-danger" title="Required">*</span>
              </span>
              <span class="text-slate block truncate text-xs"><span class="font-mono">{{ field.name }}</span> · {{ typeLabel(field.type) }}<template v-if="field.width === 'half'"> · half</template></span>
              <span v-if="invalid.includes(fieldId(field))" class="text-danger block text-xs font-medium">Needs attention</span>
            </button>
            <label class="text-slate flex items-center gap-1 text-xs" :title="isLocked(field) ? 'Every form shows this field' : 'Show on the site'">
              <input type="checkbox" class="accent-[var(--color-leaf)]" :checked="field.visible" :disabled="isLocked(field)" :aria-label="`Show ${field.label}`" @change="toggleVisible(field)">
              <span class="hidden sm:inline">Visible</span>
            </label>
            <button type="button" class="hx-btn-ghost !px-2 !py-1 !text-xs" :aria-label="`Move ${field.label} up`" :disabled="!canMove(gi, fi, -1)" @click="move(gi, fi, -1)">↑</button>
            <button type="button" class="hx-btn-ghost !px-2 !py-1 !text-xs" :aria-label="`Move ${field.label} down`" :disabled="!canMove(gi, fi, 1)" @click="move(gi, fi, 1)">↓</button>
          </li>
        </template>
      </draggable>
    </section>
  </div>
</template>
