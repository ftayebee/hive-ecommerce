<script setup lang="ts">
/** Accessible labelled field: input | textarea | select | checkbox. */
const props = withDefaults(defineProps<{
  label: string
  name: string
  type?: 'text' | 'email' | 'url' | 'tel' | 'textarea' | 'select' | 'checkbox'
  error?: string
  hint?: string
  required?: boolean
  options?: string[]
  placeholder?: string
  autocomplete?: string
  dark?: boolean
  rows?: number
}>(), { type: 'text', rows: 4 })

const model = defineModel<string | boolean>({ required: true })
const emit = defineEmits<{ blur: []; focus: [] }>()
const id = `f-${props.name}-${useId()}`
const describedBy = computed(() => [props.error && `${id}-err`, props.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined)
const base = computed(() => [
  'w-full rounded-sm border bg-transparent px-4 text-[1rem] transition-[border-color,box-shadow] duration-300 outline-none',
  props.dark
    ? 'border-ink-700 text-paper-100 placeholder:text-mute-400 focus:border-signal-400 focus:shadow-[0_0_0_3px_rgb(97_206_112/.18)]'
    : 'border-paper-300 bg-paper-50! text-ink-900 placeholder:text-mute-400 focus:border-ink-900 focus:shadow-[0_0_0_3px_rgb(17_23_19/.08)]',
  props.error && 'border-danger!',
])
</script>

<template>
  <div>
    <template v-if="type === 'checkbox'">
      <label :for="id" class="flex cursor-pointer items-start gap-3 text-sm" :class="dark ? 'text-mute-300' : 'text-mute-500'">
        <input
          :id="id" v-model="model" type="checkbox" :name="name" :required="required"
          :aria-invalid="!!error" :aria-describedby="describedBy"
          class="mt-0.5 size-5 shrink-0 cursor-pointer rounded-xs accent-signal-700"
          @blur="emit('blur')" @focus="emit('focus')"
        >
        <span><slot>{{ label }}</slot></span>
      </label>
    </template>
    <template v-else>
      <label :for="id" class="mb-2 block text-sm font-medium" :class="dark ? 'text-paper-100' : 'text-ink-900'">
        {{ label }}<span v-if="required" class="text-signal-700" aria-hidden="true"> *</span><span v-else class="font-normal" :class="dark ? 'text-mute-300' : 'text-mute-500'"> (optional)</span>
      </label>
      <textarea
        v-if="type === 'textarea'" :id="id" v-model="model as string" :name="name" :rows="rows" :required="required"
        :placeholder="placeholder" :aria-invalid="!!error" :aria-describedby="describedBy"
        :class="[base, 'resize-y py-3']" @blur="emit('blur')" @focus="emit('focus')"
      />
      <div v-else-if="type === 'select'" class="relative">
        <select
          :id="id" v-model="model as string" :name="name" :required="required" :aria-invalid="!!error" :aria-describedby="describedBy"
          :class="[base, 'h-[52px] cursor-pointer appearance-none pr-10']" @blur="emit('blur')" @focus="emit('focus')"
        >
          <option value="" disabled>{{ placeholder || 'Select an option' }}</option>
          <option v-for="o in options" :key="o" :value="o">{{ o }}</option>
        </select>
        <UiIcon name="chevron-down" :size="18" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mute-400" />
      </div>
      <input
        v-else :id="id" v-model="model as string" :type="type" :name="name" :required="required" :placeholder="placeholder"
        :autocomplete="autocomplete" :aria-invalid="!!error" :aria-describedby="describedBy"
        :class="[base, 'h-[52px]']" @blur="emit('blur')" @focus="emit('focus')"
      >
    </template>
    <p v-if="hint && !error" :id="`${id}-hint`" class="mt-1.5 text-sm" :class="dark ? 'text-mute-400' : 'text-mute-500'">{{ hint }}</p>
    <p v-if="error" :id="`${id}-err`" class="mt-1.5 flex items-center gap-1.5 text-sm text-danger" :class="dark && 'text-[#F08A78]!'" role="alert">{{ error }}</p>
  </div>
</template>
