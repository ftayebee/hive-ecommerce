<script setup lang="ts">
/**
 * Button / link. Variants:
 *  - solid: ink pill (on bone) · chloro: chlorophyll pill (on ink) · line: outlined · text: underline link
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
// Home ("hx") pills site-wide: green primary, white secondary, glass on dark panels.
const skin: Record<string, string> = {
  solid: 'bg-chloro text-[#0E1B12] hover:bg-[#55C064] hover:shadow-[0_14px_30px_-14px_rgb(35_150_74/.9)]',
  chloro: 'bg-chloro text-[#0E1B12] hover:bg-[#55C064] hover:shadow-[0_14px_30px_-14px_rgb(35_150_74/.9)]',
  line: 'bg-white text-navy shadow-[0_0_0_1px_rgb(19_37_58/.12)] hover:shadow-[0_0_0_1px_rgb(19_37_58/.3),0_12px_28px_-16px_rgb(19_37_58/.4)]',
  'line-light': 'bg-white/[.06] text-white shadow-[0_0_0_1px_rgb(255_255_255/.16)] hover:bg-white/[.12]',
  text: 'text-current',
}
</script>

<template>
  <component
    :is="tag" v-bind="attrs"
    class="group relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 active:scale-[.98] disabled:pointer-events-none disabled:opacity-40"
    :class="[skin[variant], variant === 'text' ? 'px-0 underline decoration-1 underline-offset-[6px] hover:decoration-2' : size === 'lg' ? 'h-14 px-7 text-[1rem]' : size === 'sm' ? 'h-10 px-5 text-sm' : 'h-12 px-6 text-[.95rem]']"
    @click="emit('click', $event)"
  >
    <span class="relative flex items-center gap-2.5">
      <slot />
      <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9" /></svg>
      <UiIcon v-else-if="arrow" name="arrow" :size="17" :stroke="2" class="transition-transform duration-300 group-hover:translate-x-1" />
    </span>
  </component>
</template>
