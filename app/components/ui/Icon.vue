<script setup lang="ts">
/** Minimal functional icons only (no decorative icon set). */
type Name = 'arrow' | 'arrow-ne' | 'plus' | 'minus' | 'close' | 'menu' | 'whatsapp' | 'mail' | 'calendar' | 'linkedin' | 'youtube' | 'instagram' | 'x'
const props = withDefaults(defineProps<{ name: Name; size?: number; stroke?: number }>(), { size: 20, stroke: 1.6 })
const d: Record<Name, string> = {
  'arrow': '<path d="M4 12h16M14 6l6 6-6 6"/>',
  'arrow-ne': '<path d="M7 17 17 7M9 7h8v8"/>',
  'plus': '<path d="M12 5v14M5 12h14"/>',
  'minus': '<path d="M5 12h14"/>',
  'close': '<path d="M6 6l12 12M18 6 6 18"/>',
  'menu': '<path d="M3 9h18M3 15h12"/>',
  'whatsapp': '<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 9.5c.3 2 2.5 4.3 4.5 4.6l1.2-1.2 1.8.9c-.2 1.2-1.2 1.8-2.3 1.7A6.6 6.6 0 0 1 8.3 9.6c-.1-1.1.5-2.1 1.7-2.3l.9 1.8z"/>',
  'mail': '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/>',
  'calendar': '<rect x="3" y="4" width="18" height="17" rx="1"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  'linkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  'youtube': '<path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  'instagram': '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/>',
  'x': '<path d="M4 4l16 16M20 4 4 20"/>',
}
const svg = computed(() => d[props.name])
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="stroke" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" v-html="svg" />
</template>
