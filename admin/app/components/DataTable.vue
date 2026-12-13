<script setup lang="ts" generic="Row extends Record<string, any>">
import { computed } from 'vue'

/**
 * Plain accessible table. Cells render as text unless a `cell-{key}` slot is given.
 * With `selectable`, a checkbox column drives v-model:selected (row keys).
 */
const props = withDefaults(defineProps<{
  columns: { key: string; label: string; class?: string }[]
  rows: Row[]
  rowKey?: string
  selectable?: boolean
  loading?: boolean
  empty?: string
  caption?: string
}>(), { rowKey: 'id', selectable: false, loading: false, empty: 'Nothing here yet.', caption: '' })

const selected = defineModel<(string | number)[]>('selected', { default: () => [] })

const keys = computed(() => props.rows.map((r) => r[props.rowKey] as string | number))
const allSelected = computed(() => keys.value.length > 0 && keys.value.every((k) => selected.value.includes(k)))
const someSelected = computed(() => !allSelected.value && keys.value.some((k) => selected.value.includes(k)))

function toggleAll(on: boolean) {
  selected.value = on ? [...keys.value] : []
}
function toggle(k: string | number, on: boolean) {
  selected.value = on ? [...new Set([...selected.value, k])] : selected.value.filter((x) => x !== k)
}
</script>

<template>
  <div class="hx-card overflow-x-auto">
    <table class="w-full text-left text-sm" :aria-busy="loading">
      <caption v-if="caption" class="sr-only">{{ caption }}</caption>
      <thead>
        <tr class="border-line text-slate border-b text-xs uppercase tracking-wider">
          <th v-if="selectable" scope="col" class="w-10 px-4 py-3">
            <input
              type="checkbox" class="accent-[var(--color-leaf)]" aria-label="Select all" :checked="allSelected" :indeterminate="someSelected"
              :disabled="!rows.length" @change="toggleAll(($event.target as HTMLInputElement).checked)"
            >
          </th>
          <th v-for="c in columns" :key="c.key" scope="col" class="px-4 py-3 font-semibold" :class="c.class">{{ c.label }}</th>
        </tr>
      </thead>
      <tbody :class="{ 'opacity-60': loading }">
        <tr v-if="!rows.length">
          <td :colspan="columns.length + (selectable ? 1 : 0)" class="text-slate px-4 py-10 text-center">{{ loading ? 'Loading…' : empty }}</td>
        </tr>
        <tr v-for="row in rows" :key="row[rowKey]" class="border-line border-b last:border-0 hover:bg-cream/60">
          <td v-if="selectable" class="px-4 py-3">
            <input
              type="checkbox" class="accent-[var(--color-leaf)]" :aria-label="`Select row ${row[rowKey]}`" :checked="selected.includes(row[rowKey])"
              @change="toggle(row[rowKey], ($event.target as HTMLInputElement).checked)"
            >
          </td>
          <td v-for="c in columns" :key="c.key" class="px-4 py-3 align-top" :class="c.class">
            <slot :name="`cell-${c.key}`" :row="row">{{ row[c.key] }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
