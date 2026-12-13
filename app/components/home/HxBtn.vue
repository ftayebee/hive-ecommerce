<script setup lang="ts">
/** Home button: green pill (primary), white pill (secondary) or glass pill on dark panels. */
const props = withDefaults(defineProps<{ to?: string; href?: string; variant?: 'primary' | 'secondary' | 'dark'; size?: 'md' | 'lg'; arrow?: boolean }>(), { variant: 'primary', size: 'md', arrow: true })
const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : 'a'))
const skin = {
  primary: 'bg-chloro text-[#0E1B12] hover:bg-[#55C064] hover:shadow-[0_14px_30px_-14px_rgb(35_150_74/.9)]',
  secondary: 'bg-white text-navy shadow-[0_0_0_1px_rgb(19_37_58/.12)] hover:shadow-[0_0_0_1px_rgb(19_37_58/.3),0_12px_28px_-16px_rgb(19_37_58/.4)]',
  dark: 'bg-white/[.06] text-white shadow-[0_0_0_1px_rgb(255_255_255/.16)] hover:bg-white/[.12]',
}
</script>

<template>
  <component
    :is="tag" v-bind="to ? { to } : { href }"
    class="group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 active:scale-[.98]"
    :class="[skin[variant], size === 'lg' ? 'h-14 px-7 text-[1rem]' : 'h-12 px-6 text-[.95rem]']"
  >
    <slot />
    <UiIcon v-if="arrow" name="arrow" :size="17" :stroke="2" class="transition-transform duration-300 group-hover:translate-x-1" />
  </component>
</template>
