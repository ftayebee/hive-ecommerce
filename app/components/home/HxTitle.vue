<script setup lang="ts">
/**
 * Home headline with word-rise reveal: `*words*` take the green accent, `|` breaks the line.
 * Full text is exposed once via aria-label; the animated spans are hidden from AT.
 */
const props = withDefaults(defineProps<{ text: string; tag?: string; delay?: number }>(), { tag: 'h2', delay: 0 })
const plain = computed(() => props.text.replace(/[*|]/g, ' ').replace(/\s+/g, ' ').trim())
const tokens = computed(() => {
  const out: { w: string; accent: boolean; br: boolean }[] = []
  let on = false
  for (const raw of props.text.split(/(\s+|\|)/)) {
    if (!raw || /^\s+$/.test(raw)) continue
    if (raw === '|') { out.push({ w: '', accent: false, br: true }); continue }
    let w = raw
    const open = w.startsWith('*')
    if (open) { on = true; w = w.slice(1) }
    const close = /\*[.,!?:;]?$/.test(w)
    w = w.replace(/\*/g, '')
    out.push({ w, accent: on || open, br: false })
    if (close) on = false
  }
  return out
})
</script>

<template>
  <component :is="tag" class="rise" :aria-label="plain" :style="{ '--d': `${delay}s` }">
    <template v-for="(t, i) in tokens" :key="i">
      <br v-if="t.br" aria-hidden="true">
      <template v-else>
        <span class="w" aria-hidden="true"><span :class="t.accent ? 'hx-accent' : ''" :style="{ '--i': Math.min(i, 8) }">{{ t.w }}</span></span>{{ ' ' }}
      </template>
    </template>
  </component>
</template>
