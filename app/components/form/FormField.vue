<script setup lang="ts">
/** Underline field: input | textarea | select | checkbox | multiselect (checkbox group) | radio. Labels always visible; errors linked. */
const props = withDefaults(defineProps<{
  label: string; name: string
  type?: 'text' | 'email' | 'url' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'multiselect' | 'radio'
  error?: string; hint?: string; required?: boolean; options?: string[]; placeholder?: string; autocomplete?: string; light?: boolean; rows?: number
}>(), { type: 'text', rows: 4 })
const model = defineModel<string | boolean | string[]>({ required: true })
const emit = defineEmits<{ blur: [] }>()
// Explicit binding for <select> (deterministic across re-renders); re-validates on change.
const onSelect = (e: Event) => { model.value = (e.target as HTMLSelectElement).value; emit('blur') }
const selected = computed(() => (Array.isArray(model.value) ? model.value : []))
const toggle = (o: string, on: boolean) => { model.value = on ? [...selected.value, o] : selected.value.filter((x) => x !== o); emit('blur') }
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
    <fieldset v-else-if="type === 'multiselect' || type === 'radio'" :aria-invalid="!!error" :aria-describedby="describedBy" class="min-w-0 border-0 p-0">
      <legend class="kicker block" :class="light ? 'text-mute-d' : 'text-mute'">
        {{ label }}<span v-if="required" aria-hidden="true" :class="light ? 'text-chloro' : 'text-deep'"> *</span><span v-else class="normal-case"> (optional)</span>
      </legend>
      <div class="mt-3 grid gap-2.5">
        <label v-for="o in options" :key="o" class="flex cursor-pointer items-start gap-3 text-[1.02rem]" :class="light ? 'text-bone' : 'text-ink'">
          <input v-if="type === 'radio'" type="radio" :name="name" :value="o" :checked="model === o" class="mt-1 size-4 shrink-0 cursor-pointer accent-deep" @change="model = o; emit('blur')">
          <input v-else type="checkbox" :name="name" :value="o" :checked="selected.includes(o)" class="mt-1 size-4 shrink-0 cursor-pointer accent-deep" @change="toggle(o, ($event.target as HTMLInputElement).checked)">
          <span>{{ o }}</span>
        </label>
      </div>
    </fieldset>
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
