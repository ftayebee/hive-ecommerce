<script setup lang="ts">
/**
 * Floating pill navigation: logo · primary links · CTA · menu (small screens).
 * Hides on scroll down, returns on scroll up; gains a stronger shadow once scrolled.
 */
const open = defineModel<boolean>('open', { default: false })
const hidden = ref(false)
const scrolled = ref(false)
let last = 0
const route = useRoute()
const links = [
  { label: 'Services', to: '/services/' },
  { label: 'Work', to: '/work/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Insights', to: '/insights/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]
const isActive = (to: string) => route.path === to || (to !== '/' && route.path.startsWith(to))

function read() {
  const y = scrollY
  hidden.value = y > 600 && y > last + 2 && !open.value
  if (y < last - 2 || y < 600) hidden.value = false
  scrolled.value = y > 24
  last = y
}
onMounted(() => { read(); addEventListener('scroll', read, { passive: true }) })
onBeforeUnmount(() => removeEventListener('scroll', read))
watch(() => route.fullPath, () => { open.value = false; requestAnimationFrame(read) })
</script>

<template>
  <header class="topbar pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-700 ease-(--ease-organic) sm:px-5 sm:pt-4" :class="hidden ? '-translate-y-[130%]' : ''">
    <a href="#main" class="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">Skip to content</a>
    <div
      class="pointer-events-auto mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-4 rounded-full bg-white/90 pl-5 pr-2 font-[Inter_Variable,Inter,sans-serif] text-navy backdrop-blur-xl transition-shadow duration-500 sm:pl-6"
      :class="scrolled || open ? 'shadow-[0_0_0_1px_rgb(19_37_58/.08),0_18px_40px_-20px_rgb(19_37_58/.35)]' : 'shadow-[0_0_0_1px_rgb(19_37_58/.07),0_10px_30px_-22px_rgb(19_37_58/.3)]'"
    >
      <SiteLogo />
      <nav aria-label="Main" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="l in links" :key="l.to">
            <NuxtLink
              :to="l.to" class="relative rounded-full px-3.5 py-2 text-[.92rem] font-medium transition-colors hover:text-navy"
              :class="isActive(l.to) ? 'text-navy' : 'text-slate'"
            >
              {{ l.label }}
              <span class="absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-chloro transition-transform duration-500 ease-(--ease-organic)" :class="isActive(l.to) ? 'scale-x-100' : 'scale-x-0'" />
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="flex items-center gap-2">
        <NuxtLink to="/growth-audit/" class="group inline-flex h-11 items-center gap-2 rounded-full bg-chloro px-5 text-[.92rem] font-semibold text-[#0E1B12] transition-[background-color,box-shadow] duration-300 hover:bg-[#55C064] hover:shadow-[0_10px_24px_-12px_rgb(35_150_74/.8)] max-sm:hidden">
          Free growth audit
          <UiIcon name="arrow" :size="16" :stroke="2" class="transition-transform duration-300 group-hover:translate-x-0.5" />
        </NuxtLink>
        <button
          type="button" class="grid size-11 place-items-center rounded-full bg-navy text-white lg:hidden"
          :aria-expanded="open" aria-controls="site-menu" :aria-label="open ? 'Close menu' : 'Open menu'" @click="open = !open"
        >
          <UiIcon :name="open ? 'close' : 'menu'" :size="18" :stroke="2" />
        </button>
      </div>
    </div>
  </header>
</template>
