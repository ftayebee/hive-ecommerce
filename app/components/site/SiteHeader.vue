<script setup lang="ts">
import { categories, servicesIn, servicePath, categoryPath } from '~/data/catalog'

const route = useRoute()
const scrolled = ref(false)
const hidden = ref(false)
const megaOpen = ref(false)
const mobileOpen = ref(false)
const activeCat = ref(categories[0]?.slug ?? 'amazon')

/** Pages with a dark hero set `definePageMeta({ theme: 'dark' })` */
const darkHero = computed(() => route.meta.theme === 'dark')
const onDark = computed(() => darkHero.value && !scrolled.value && !megaOpen.value)

let lastY = 0
const onScroll = () => {
  const y = window.scrollY
  scrolled.value = y > 24
  hidden.value = y > 400 && y > lastY && !megaOpen.value
  lastY = y
}
const onDocKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  if (megaOpen.value) {
    megaOpen.value = false
    ;(document.querySelector('[aria-controls="mega-menu"]') as HTMLElement | null)?.focus()
  }
  if (mobileOpen.value) mobileOpen.value = false
}
const onDocClick = (e: MouseEvent) => {
  if (megaOpen.value && !(e.target as HTMLElement).closest('header')) megaOpen.value = false
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onDocKey)
  document.addEventListener('click', onDocClick)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onDocKey)
  document.removeEventListener('click', onDocClick)
})

watch(() => route.fullPath, () => {
  megaOpen.value = false
  mobileOpen.value = false
})

let closeTimer: ReturnType<typeof setTimeout> | undefined
const openMega = () => { clearTimeout(closeTimer); megaOpen.value = true }
const closeMegaSoon = () => { closeTimer = setTimeout(() => (megaOpen.value = false), 160) }
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { megaOpen.value = false } }

const links = [
  { label: 'Industries', to: '/industries/' },
  { label: 'Our Work', to: '/work/' },
  { label: 'Resources', to: '/insights/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]
// Normalise trailing slash: prerender may resolve `/work` while the client sees `/work/`.
const isActive = (p: string) => `${route.path.replace(/\/$/, '')}/`.startsWith(p.endsWith('/') ? p : `${p}/`)
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-(--ease-out-expo)"
    :class="[
      hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0',
      scrolled || megaOpen ? 'bg-paper-100/85 shadow-[0_1px_0_var(--color-paper-300)] backdrop-blur-xl' : 'bg-transparent',
    ]"
    @keydown="onKey"
  >
    <a href="#main" class="sr-only z-[60] rounded-full bg-ink-900 px-4 py-2 text-paper-100 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">Skip to content</a>
    <div class="container-x flex h-(--header-h) items-center justify-between gap-6">
      <SiteLogo :dark="onDark" />

      <nav aria-label="Primary" class="hidden lg:block">
        <ul class="flex items-center gap-0 whitespace-nowrap text-[.92rem] xl:gap-1 xl:text-[.95rem]">
          <li class="relative" @mouseenter="openMega" @mouseleave="closeMegaSoon">
            <button
              type="button"
              class="flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors"
              :class="[onDark ? 'text-paper-100/80 hover:text-paper-100' : 'text-ink-900/75 hover:text-ink-900', isActive('/services') && (onDark ? 'text-paper-100!' : 'text-ink-900!')]"
              :aria-expanded="megaOpen"
              aria-controls="mega-menu"
              @click="megaOpen = !megaOpen"
              @focus="openMega"
            >
              Services
              <UiIcon name="chevron-down" :size="14" :stroke="2" class="transition-transform duration-300" :class="megaOpen && 'rotate-180'" />
            </button>
          </li>
          <li v-for="l in links" :key="l.to" :class="l.to === '/contact/' && 'hidden xl:list-item'">
            <NuxtLink
              :to="l.to"
              class="relative rounded-full px-4 py-2 transition-colors"
              :class="[onDark ? 'text-paper-100/80 hover:text-paper-100' : 'text-ink-900/75 hover:text-ink-900', isActive(l.to) && (onDark ? 'text-paper-100!' : 'text-ink-900!')]"
            >
              {{ l.label }}
              <span v-if="isActive(l.to)" class="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-signal-400" />
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <UiButton to="/growth-audit/" :variant="onDark ? 'signal' : 'primary'" size="sm" class="max-sm:hidden!">Free Growth Audit</UiButton>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full lg:hidden"
          :class="onDark ? 'bg-paper-100/10 text-paper-100' : 'bg-ink-900 text-paper-100'"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-menu"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <UiIcon :name="mobileOpen ? 'close' : 'menu'" :size="20" :stroke="1.8" />
        </button>
      </div>
    </div>

    <!-- Mega menu -->
    <Transition
      enter-active-class="transition duration-500 ease-(--ease-out-expo)" enter-from-class="opacity-0 -translate-y-3"
      leave-active-class="transition duration-200" leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-show="megaOpen" id="mega-menu"
        class="absolute inset-x-0 top-full hidden max-h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-paper-300 bg-paper-100 shadow-(--shadow-float) lg:block"
        data-lenis-prevent
        @mouseenter="openMega" @mouseleave="closeMegaSoon"
      >
        <div class="container-x grid grid-cols-12 gap-8 py-10">
          <ul class="col-span-4 flex flex-col" role="list">
            <li v-for="c in categories" :key="c.slug">
              <NuxtLink
                :to="categoryPath(c.slug)"
                class="group flex items-center gap-4 rounded-md px-3 py-3 transition-colors"
                :class="activeCat === c.slug ? 'bg-paper-200' : 'hover:bg-paper-200/60'"
                @mouseenter="activeCat = c.slug" @focus="activeCat = c.slug"
              >
                <UiHexTile :icon="c.icon" size="sm" :tone="activeCat === c.slug ? 'signal' : 'paper'" />
                <span class="flex-1">
                  <span class="block font-medium tracking-[-.01em]">{{ c.navLabel }}</span>
                  <span class="block text-sm text-mute-500">{{ c.short }}</span>
                </span>
                <UiIcon name="arrow-right" :size="16" class="opacity-0 transition-opacity group-hover:opacity-100" />
              </NuxtLink>
            </li>
          </ul>
          <div class="col-span-5 border-l border-paper-300 pl-8">
            <template v-for="c in categories" :key="c.slug">
              <div v-if="activeCat === c.slug">
                <p class="eyebrow mb-4 text-mute-500">{{ c.navLabel }} services</p>
                <ul class="grid grid-cols-1 gap-1" role="list">
                  <li v-for="s in servicesIn(c.slug)" :key="s.slug">
                    <NuxtLink :to="servicePath(s)" class="group block rounded-md px-3 py-2.5 transition-colors hover:bg-paper-200">
                      <span class="flex items-center gap-2 font-medium">{{ s.navLabel || s.title }}<UiIcon name="arrow-up-right" :size="14" class="opacity-0 transition-opacity group-hover:opacity-100" /></span>
                      <span class="block text-sm leading-snug text-mute-500">{{ s.short }}</span>
                    </NuxtLink>
                  </li>
                </ul>
                <NuxtLink :to="categoryPath(c.slug)" class="mt-4 inline-flex items-center gap-2 px-3 text-sm font-medium text-signal-700 hover:underline">
                  Explore {{ c.navLabel }} <UiIcon name="arrow-right" :size="14" />
                </NuxtLink>
              </div>
            </template>
          </div>
          <div class="hex-texture col-span-3 flex flex-col justify-between rounded-lg bg-ink-900 p-7 text-paper-100">
            <div>
              <p class="eyebrow text-signal-400">Not sure where to start?</p>
              <p class="mt-4 text-[1.45rem] font-medium leading-tight tracking-[-.025em]">Get a free growth audit of your marketplace accounts.</p>
              <p class="mt-3 text-sm text-mute-300">We review advertising, listings and account health, then send you a prioritized plan.</p>
            </div>
            <UiButton to="/growth-audit/" variant="signal" size="sm" class="mt-8 self-start">Request my audit</UiButton>
          </div>
        </div>
        <div class="border-t border-paper-300">
          <div class="container-x flex items-center justify-between py-4 text-sm">
            <NuxtLink to="/services/" class="font-medium hover:underline">View all services</NuxtLink>
            <span class="text-mute-500">Amazon · Walmart · Shopify · TikTok Shop · eBay · Etsy · WooCommerce</span>
          </div>
        </div>
      </div>
    </Transition>

    <SiteMobileMenu v-model:open="mobileOpen" />
  </header>
</template>
