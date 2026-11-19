<script setup lang="ts">
/**
 * Two-voice headline with word-rise reveal.
 *  - `*words*` render in the Boska italic counter-voice
 *  - `|` forces a line break
 * Accessible: full text in aria-label, visual spans hidden from AT.
 */
const props = withDefaults(defineProps<{ text: string; tag?: string; delay?: number; accent?: string }>(), { tag: 'h2', delay: 0, accent: '' })

const plain = computed(() => props.text.replace(/[*|]/g, ' ').replace(/\s+/g, ' ').trim())
const tokens = computed(() => {
  const out: { w: string; serif: boolean; br: boolean }[] = []
  let serif = false
  for (const raw of props.text.split(/(\s+|\|)/)) {
    if (!raw || /^\s+$/.test(raw)) continue
    if (raw === '|') { out.push({ w: '', serif: false, br: true }); continue }
    let w = raw
    const open = w.startsWith('*')
    if (open) { serif = true; w = w.slice(1) }
    const close = /\*[.,!?:;]?$/.test(w)
    w = w.replace(/\*/g, '')
    out.push({ w, serif: serif || open, br: false })
    if (close) serif = false
  }
  return out
})
</script>

<template>
  <component :is="tag" class="rise" :aria-label="plain" :style="{ '--d': `${delay}s` }">
    <template v-for="(t, i) in tokens" :key="i">
      <br v-if="t.br" aria-hidden="true">
      <template v-else>
        <span class="w" aria-hidden="true"><span :class="t.serif ? ['serif', accent] : ''" :style="{ '--i': Math.min(i, 6) }">{{ t.w }}</span></span>{{ ' ' }}
      </template>
    </template>
  </component>
</template>
