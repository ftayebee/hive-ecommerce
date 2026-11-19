<script setup lang="ts">
/** Underline field: input | textarea | select | checkbox. Labels always visible; errors linked. */
const props = withDefaults(defineProps<{
  label: string; name: string
  type?: 'text' | 'email' | 'url' | 'tel' | 'textarea' | 'select' | 'checkbox'
  error?: string; hint?: string; required?: boolean; options?: string[]; placeholder?: string; autocomplete?: string; light?: boolean; rows?: number
}>(), { type: 'text', rows: 4 })
const model = defineModel<string | boolean>({ required: true })
const emit = defineEmits<{ blur: [] }>()
// Explicit binding for <select> (deterministic across re-renders); re-validates on change.
const onSelect = (e: Event) => { model.value = (e.target as HTMLSelectElement).value; emit('blur') }
const id = `f-${props.name}-${useId()}`
const describedBy = computed(() => [props.error && `${id}-err`, props.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined)
const field = computed(() => [
  'w-full bg-transparent border-0 border-b-[1.5px] px-0 text-[1.08rem] outline-none transition-colors duration-300 rounded-none',
  props.light ? 'border-rule-d text-bone placeholder:text-mute-d focus:border-chloro' : 'border-rule text-ink placeholder:text-mute focus:border-ink',
  props.error && 'border-danger!',
])
</script>

<template>
  <div>
    <label v-if="type === 'checkbox'" :for="id" class="flex cursor-pointer items-start gap-3 text-sm" :class="light ? 'text-mute-d' : 'text-mute'">
      <input :id="id" v-model="model" type="checkbox" :name="name" :required="required" :aria-invalid="!!error" :aria-describedby="describedBy" class="mt-0.5 size-5 shrink-0 cursor-pointer accent-deep" @blur="emit('blur')">
      <span><slot>{{ label }}</slot></span>
    </label>
    <template v-else>
      <label :for="id" class="kicker block" :class="light ? 'text-mute-d' : 'text-mute'">
        {{ label }}<span v-if="required" aria-hidden="true" :class="light ? 'text-chloro' : 'text-deep'"> *</span><span v-else class="normal-case"> (optional)</span>
      </label>
      <textarea v-if="type === 'textarea'" :id="id" v-model="model as string" :name="name" :rows="rows" :required="required" :placeholder="placeholder" :aria-invalid="!!error" :aria-describedby="describedBy" :class="[field, 'resize-y pb-2 pt-2']" @blur="emit('blur')" />
      <div v-else-if="type === 'select'" class="relative">
        <select :id="id" :value="model" :name="name" :required="required" :aria-invalid="!!error" :aria-describedby="describedBy" :class="[field, 'h-12 cursor-pointer appearance-none pr-8']" @change="onSelect" @blur="emit('blur')">
          <option value="" disabled :selected="!model">{{ placeholder || 'Choose one' }}</option>
          <option v-for="o in options" :key="o" :value="o" :selected="model === o" class="text-ink">{{ o }}</option>
        </select>
        <svg class="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6" /></svg>
      </div>
      <input v-else :id="id" v-model="model as string" :type="type" :name="name" :required="required" :placeholder="placeholder" :autocomplete="autocomplete" :aria-invalid="!!error" :aria-describedby="describedBy" :class="[field, 'h-12']" @blur="emit('blur')">
    </template>
    <p v-if="hint && !error" :id="`${id}-hint`" class="mt-1.5 text-sm" :class="light ? 'text-mute-d' : 'text-mute'">{{ hint }}</p>
    <p v-if="error" :id="`${id}-err`" role="alert" class="mt-1.5 text-sm" :class="light ? 'text-[#F2A493]' : 'text-danger'">{{ error }}</p>
  </div>
</template>
