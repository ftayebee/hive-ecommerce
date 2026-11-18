<script setup lang="ts">
/**
 * Accessible word-mask reveal for headings.
 * Usage: <SplitText tag="h2" text="Seven solution lines. *One* connected system." />
 * Words wrapped in *asterisks* render in the Instrument Serif italic accent.
 * The full text is exposed to assistive tech via aria-label; visual spans are aria-hidden.
 */
const props = withDefaults(defineProps<{ text: string; tag?: string; accentClass?: string; delay?: number }>(), {
  tag: 'h2',
  accentClass: '',
  delay: 0,
})

const plain = computed(() => props.text.replace(/\*/g, ''))
const words = computed(() => {
  const out: { w: string; accent: boolean; br: boolean }[] = []
  let accent = false
  for (const raw of props.text.split(/(\s+|\|)/)) {
    if (!raw || /^\s+$/.test(raw)) continue
    if (raw === '|') { out.push({ w: '', accent: false, br: true }); continue }
    let w = raw
    const opens = w.startsWith('*')
    if (opens) { accent = true; w = w.slice(1) }
    const closes = w.endsWith('*') || /\*[.,!?:;]$/.test(w)
    w = w.replace(/\*/g, '')
    out.push({ w, accent: accent || opens, br: false })
    if (closes) accent = false
  }
  return out
})
</script>

<template>
  <component :is="tag" class="split-ready" :aria-label="plain.replace(/\|/g, ' ')" :style="{ '--d': `${delay}s` }">
    <template v-for="(item, i) in words" :key="i">
      <br v-if="item.br" aria-hidden="true">
      <template v-else>
        <span class="line-mask inline-block! align-top" aria-hidden="true"><span class="line-inner" :class="item.accent ? ['serif-accent', accentClass] : ''" :style="{ '--i': i }">{{ item.w }}</span></span>{{ ' ' }}
      </template>
    </template>
  </component>
</template>
