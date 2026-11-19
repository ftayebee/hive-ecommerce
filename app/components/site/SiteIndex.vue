<script setup lang="ts">
/** Vertical section index (desktop): lists `[data-index]` sections of the current page. */
const items = ref<{ label: string; el: HTMLElement }[]>([])
const active = ref(0)
const route = useRoute()
const { $smooth } = useNuxtApp()

function collect() {
  items.value = Array.from(document.querySelectorAll<HTMLElement>('[data-index]')).map(el => ({ label: el.dataset.index!, el }))
  onScroll()
}
function onScroll() {
  const c = innerHeight * 0.45
  let a = 0
  items.value.forEach((it, i) => { if (it.el.getBoundingClientRect().top <= c) a = i })
  active.value = a
}
onMounted(() => { collect(); addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
const nuxtApp = useNuxtApp()
nuxtApp.hook('page:finish', () => { requestAnimationFrame(collect) })
watch(() => route.fullPath, () => requestAnimationFrame(collect))
const go = (el: HTMLElement) => $smooth?.to(el, -20)
</script>

<template>
  <nav v-if="items.length >= 3" aria-label="Page sections" class="site-index fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
    <ol class="flex flex-col gap-3">
      <li v-for="(it, i) in items" :key="it.label">
        <button type="button" class="group flex items-center gap-3 text-[.72rem] font-medium uppercase tracking-[.05em] transition-opacity" :class="active === i ? '' : 'idx-dim'" :aria-current="active === i ? 'step' : undefined" @click="go(it.el)">
          <span class="h-px transition-[width] duration-700 ease-(--ease-organic)" :class="active === i ? 'w-7 bg-chloro' : 'w-3 bg-current'" />
          <span class="tabular-nums">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-700 ease-(--ease-organic) group-hover:max-w-40" >{{ it.label }}</span>
        </button>
      </li>
    </ol>
  </nav>
</template>

<style>
html.tone-ink .site-index { color: var(--color-bone); }
.site-index .idx-dim { color: var(--color-mute); }
html.tone-ink .site-index .idx-dim { color: var(--color-mute-d); }
</style>
