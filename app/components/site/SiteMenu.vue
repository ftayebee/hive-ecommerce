<script setup lang="ts">
import { categories, servicesIn, servicePath, categoryPath } from '~/data/catalog'
import { site } from '~/data/site'

/** Full-screen menu. Opens as an ink membrane growing from the menu button. */
const open = defineModel<boolean>('open', { default: false })
const { $smooth } = useNuxtApp()
const panel = ref<HTMLElement | null>(null)
const cat = ref(categories[0]?.slug ?? '')
const primary = [
  { label: 'Services', to: '/services/' },
  { label: 'Work', to: '/work/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Insights', to: '/insights/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]
watch(open, (v) => {
  if (!import.meta.client) return
  v ? $smooth?.stop() : $smooth?.start()
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) nextTick(() => panel.value?.querySelector<HTMLElement>('a')?.focus())
})
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open.value) open.value = false }
onMounted(() => addEventListener('keydown', onKey))
onBeforeUnmount(() => removeEventListener('keydown', onKey))
</script>

<template>
  <div
    id="site-menu" ref="panel" class="ink fixed inset-0 z-40 overflow-y-auto overscroll-contain transition-[clip-path] duration-[900ms] ease-(--ease-membrane)"
    :class="open ? '[clip-path:circle(150%_at_calc(100%-3rem)_2.25rem)]' : 'pointer-events-none [clip-path:circle(0%_at_calc(100%-3rem)_2.25rem)]'"
    role="dialog" aria-modal="true" aria-label="Site menu" :aria-hidden="!open" :inert="!open"
    data-lenis-prevent
  >
    <div class="gx grid min-h-full gap-12 pb-10 pt-[calc(var(--bar)+4vh)] lg:grid-cols-12">
      <nav class="lg:col-span-6" aria-label="Primary">
        <ol>
          <li v-for="(l, i) in primary" :key="l.to" class="overflow-hidden">
            <NuxtLink
              :to="l.to" class="group flex items-baseline gap-5 py-1 transition-transform duration-[900ms] ease-(--ease-organic)"
              :class="open ? 'translate-y-0' : 'translate-y-full'" :style="{ transitionDelay: open ? `${180 + i * 50}ms` : '0ms' }"
              @click="open = false"
            >
              <span class="meta text-mute-d">0{{ i + 1 }}</span>
              <span class="d-xl text-[clamp(2.8rem,8vw,7.5rem)]! transition-colors duration-300 group-hover:text-chloro">{{ l.label }}</span>
            </NuxtLink>
          </li>
        </ol>
      </nav>
      <div class="flex flex-col gap-10 lg:col-span-5 lg:col-start-8">
        <div>
          <p class="kicker mb-4 text-mute-d">Solution lines</p>
          <div class="flex flex-wrap gap-2">
            <button v-for="c in categories" :key="c.slug" type="button" class="rounded-full px-3.5 py-1.5 text-sm transition-colors" :class="cat === c.slug ? 'bg-chloro text-ink' : 'shadow-[inset_0_0_0_1px_var(--color-rule-d)] hover:shadow-[inset_0_0_0_1px_var(--color-bone)]'" @click="cat = c.slug" @mouseenter="cat = c.slug">
              {{ c.navLabel }}
            </button>
          </div>
          <ul class="mt-6 grid gap-x-6 sm:grid-cols-2">
            <li v-for="s in servicesIn(cat)" :key="s.slug" class="border-b border-rule-d">
              <NuxtLink :to="servicePath(s)" class="flex items-center justify-between gap-3 py-3 text-[.98rem] hover:text-chloro" @click="open = false">{{ s.navLabel || s.title }}<UiIcon name="arrow-ne" :size="14" /></NuxtLink>
            </li>
          </ul>
          <NuxtLink :to="categoryPath(cat)" class="mt-4 inline-block text-sm text-chloro underline underline-offset-4" @click="open = false">Explore the whole line</NuxtLink>
        </div>
        <div class="mt-auto grid gap-6 sm:grid-cols-2">
          <div>
            <p class="kicker mb-3 text-mute-d">Start here</p>
            <UiBtn to="/growth-audit/" variant="chloro" @click="open = false">Free growth audit</UiBtn>
          </div>
          <div class="text-sm text-mute-d">
            <p class="kicker mb-3">Reach us</p>
            <p v-if="site.contact.email"><a :href="`mailto:${site.contact.email}`" class="hover:text-bone">{{ site.contact.email }}</a></p>
            <p v-if="site.contact.whatsapp"><a :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener" class="hover:text-bone">WhatsApp</a></p>
            <p><NuxtLink to="/contact/" class="hover:text-bone" @click="open = false">Contact form</NuxtLink></p>
            <p class="mt-2">{{ site.contact.hours }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
