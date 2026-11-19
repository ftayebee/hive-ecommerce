<script setup lang="ts">
/**
 * Top bar: logo · live section readout (what you're looking at) · CTA · menu.
 * Inverts automatically over ink chapters (html.tone-ink).
 */
const open = defineModel<boolean>('open', { default: false })
const label = ref('')
const hidden = ref(false)
let last = 0
const route = useRoute()

function read() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-index]'))
  const c = innerHeight * 0.45
  let cur: HTMLElement | undefined
  for (const el of els) if (el.getBoundingClientRect().top <= c) cur = el
  const i = cur ? els.indexOf(cur) : -1
  label.value = cur ? `${String(i + 1).padStart(2, '0')} — ${cur.dataset.index}` : ''
  const y = scrollY
  hidden.value = y > 500 && y > last && !open.value
  last = y
}
onMounted(() => { read(); addEventListener('scroll', read, { passive: true }) })
onBeforeUnmount(() => removeEventListener('scroll', read))
watch(() => route.fullPath, () => { open.value = false; requestAnimationFrame(read) })
</script>

<template>
  <header class="topbar fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-700 ease-(--ease-organic)" :class="[hidden ? '-translate-y-full' : '', open ? 'text-bone' : 'text-ink']">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">Skip to content</a>
    <div class="gx flex h-(--bar) items-center justify-between gap-6">
      <SiteLogo />
      <p class="meta pointer-events-none absolute left-1/2 hidden -translate-x-1/2 uppercase tabular-nums lg:block" aria-hidden="true">
        <Transition mode="out-in" enter-active-class="transition duration-500" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0 -translate-y-2">
          <span :key="label" class="inline-block">{{ open ? 'Menu' : label }}</span>
        </Transition>
      </p>
      <div class="flex items-center gap-2">
        <UiBtn to="/growth-audit/" size="sm" :variant="open ? 'chloro' : 'solid'" class="topbar-cta max-sm:hidden!">Free growth audit</UiBtn>
        <button
          type="button" class="topbar-menu group relative flex h-10 items-center gap-3 rounded-full pl-4 pr-1.5 text-sm font-medium"
          :class="open ? 'bg-bone text-ink' : 'shadow-[inset_0_0_0_1.5px_currentColor]'"
          :aria-expanded="open" aria-controls="site-menu" @click="open = !open"
        >
          <span>{{ open ? 'Close' : 'Menu' }}</span>
          <span class="menu-chip grid size-7 place-items-center rounded-full bg-ink text-bone">
            <UiIcon :name="open ? 'close' : 'menu'" :size="14" :stroke="2.2" />
          </span>
        </button>
      </div>
    </div>
  </header>
</template>

<style>
html.tone-ink .topbar:not(.text-bone) { color: var(--color-bone); }
html.tone-ink .topbar .topbar-cta { background: var(--color-chloro); color: var(--color-ink); }
html.tone-ink .topbar:not(.text-bone) .menu-chip { background: var(--color-bone); color: var(--color-ink); }
</style>
