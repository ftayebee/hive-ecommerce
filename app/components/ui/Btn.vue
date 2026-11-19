<script setup lang="ts">
/**
 * Button / link. Variants:
 *  - solid: ink pill (on bone) · chloro: chlorophyll pill (on ink) · line: outlined · text: underline link
 * Hover: the label slides and a hexagonal "cell" fills from the left.
 */
const props = withDefaults(defineProps<{
  to?: string; href?: string; external?: boolean
  variant?: 'solid' | 'chloro' | 'line' | 'line-light' | 'text'
  size?: 'lg' | 'md' | 'sm'
  type?: 'button' | 'submit'; loading?: boolean; disabled?: boolean; arrow?: boolean
}>(), { variant: 'solid', size: 'md', type: 'button', arrow: true })
const emit = defineEmits<{ click: [MouseEvent] }>()

const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : props.href ? 'a' : 'button'))
const attrs = computed(() => props.to ? { to: props.to } : props.href ? { href: props.href, ...(props.external ? { target: '_blank', rel: 'noopener' } : {}) } : { type: props.type, disabled: props.disabled || props.loading })
const skin: Record<string, string> = {
  solid: 'bg-ink text-bone',
  chloro: 'bg-chloro text-ink',
  line: 'text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)]',
  'line-light': 'text-bone shadow-[inset_0_0_0_1.5px_rgb(236_235_227/.5)]',
  text: 'text-current',
}
const fill: Record<string, string> = { solid: 'bg-chloro', chloro: 'bg-ink', line: 'bg-ink', 'line-light': 'bg-bone', text: '' }
const hoverText: Record<string, string> = { solid: 'group-hover:text-ink', chloro: 'group-hover:text-chloro', line: 'group-hover:text-bone', 'line-light': 'group-hover:text-ink', text: '' }
</script>

<template>
  <component
    :is="tag" v-bind="attrs"
    class="group relative inline-flex select-none items-center justify-center gap-3 overflow-hidden rounded-full font-medium whitespace-nowrap disabled:pointer-events-none disabled:opacity-40"
    :class="[skin[variant], variant === 'text' ? 'px-0 underline decoration-1 underline-offset-[6px] hover:decoration-2' : size === 'lg' ? 'h-16 px-8 text-[1.05rem]' : size === 'sm' ? 'h-10 px-5 text-sm' : 'h-13 px-6 text-[.98rem]']"
    @click="emit('click', $event)"
  >
    <span v-if="variant !== 'text'" aria-hidden="true" class="absolute inset-y-0 -left-[15%] w-[130%] origin-left scale-x-0 transition-transform duration-700 ease-(--ease-organic) group-hover:scale-x-100 [clip-path:polygon(6%_0,100%_0,94%_100%,0_100%)]" :class="fill[variant]" />
    <span class="relative flex items-center gap-3 transition-colors duration-500" :class="hoverText[variant]">
      <slot />
      <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9" /></svg>
      <UiIcon v-else-if="arrow" name="arrow" :size="18" class="transition-transform duration-500 ease-(--ease-organic) group-hover:translate-x-1" />
    </span>
  </component>
</template>
