<script setup lang="ts">
/**
 * Pill button with magnetic pull (fine pointers only) and rolling label.
 * variant: primary (ink on light) | signal (green, for dark sections) | outline | outline-dark | ghost
 */
const props = withDefaults(defineProps<{
  to?: string
  href?: string
  variant?: 'primary' | 'signal' | 'outline' | 'outline-dark' | 'ghost'
  size?: 'md' | 'sm'
  icon?: boolean
  type?: 'button' | 'submit'
  loading?: boolean
  disabled?: boolean
  external?: boolean
}>(), { variant: 'primary', size: 'md', icon: true, type: 'button' })

const emit = defineEmits<{ click: [MouseEvent] }>()

const el = ref<HTMLElement | { $el: HTMLElement } | null>(null)
const node = (): HTMLElement | null => {
  const v = el.value as any
  return v ? (v instanceof HTMLElement ? v : (v.$el as HTMLElement | null)) : null
}
let raf = 0
const onMove = (e: PointerEvent) => {
  const n = node()
  if (e.pointerType !== 'mouse' || !n?.style) return
  const r = n.getBoundingClientRect()
  const x = (e.clientX - (r.left + r.width / 2)) * 0.18
  const y = (e.clientY - (r.top + r.height / 2)) * 0.28
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    n.style.transform = `translate(${Math.max(-8, Math.min(8, x))}px, ${Math.max(-6, Math.min(6, y))}px)`
  })
}
const onLeave = () => {
  cancelAnimationFrame(raf)
  const n = node()
  if (n?.style) n.style.transform = ''
}

const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : props.href ? 'a' : 'button'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, ...(props.external ? { target: '_blank', rel: 'noopener' } : {}) }
  return { type: props.type, disabled: props.disabled || props.loading }
})

const variants: Record<string, string> = {
  primary: 'bg-ink-900 text-paper-100 hover:bg-ink-800',
  signal: 'bg-signal-400 text-ink-900 hover:bg-signal-300',
  outline: 'text-ink-900 shadow-[inset_0_0_0_1px_var(--color-ink-900)] hover:bg-ink-900 hover:text-paper-100',
  'outline-dark': 'text-paper-100 shadow-[inset_0_0_0_1px_rgb(247_248_242/.25)] hover:shadow-[inset_0_0_0_1px_rgb(247_248_242/.7)]',
  ghost: 'text-current px-0! h-auto! underline-offset-4 hover:underline',
}
const chip: Record<string, string> = {
  primary: 'bg-signal-400 text-ink-900',
  signal: 'bg-ink-900 text-signal-400',
  outline: 'bg-ink-900 text-paper-100',
  'outline-dark': 'bg-paper-100 text-ink-900',
  ghost: '',
}
</script>

<template>
  <component
    :is="tag"
    ref="el"
    v-bind="attrs"
    class="group relative inline-flex select-none items-center justify-center gap-3 whitespace-nowrap rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-300 ease-(--ease-out-expo) will-change-transform disabled:pointer-events-none disabled:opacity-40"
    :class="[
      variants[variant],
      size === 'md' ? 'h-[52px] text-[1rem]' : 'h-11 text-[.9rem]',
      icon && variant !== 'ghost' ? (size === 'md' ? 'pl-6 pr-[7px]' : 'pl-5 pr-[6px]') : 'px-6',
    ]"
    @pointermove="onMove"
    @pointerleave="onLeave"
    @click="emit('click', $event)"
  >
    <span class="relative block overflow-hidden">
      <span class="block transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-y-full"><slot /></span>
      <span class="absolute inset-0 block translate-y-full transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-y-0" aria-hidden="true"><slot /></span>
    </span>
    <span
      v-if="icon && variant !== 'ghost'"
      class="grid shrink-0 place-items-center rounded-full transition-transform duration-500 ease-(--ease-out-expo) group-hover:-rotate-45"
      :class="[chip[variant], size === 'md' ? 'size-[38px]' : 'size-8']"
    >
      <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9" /></svg>
      <UiIcon v-else name="arrow-right" :size="size === 'md' ? 18 : 16" :stroke="2" />
    </span>
  </component>
</template>
