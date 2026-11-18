<script setup lang="ts">
import { categories, servicesIn, servicePath, categoryPath } from '~/data/catalog'
import { site } from '~/data/site'

const open = defineModel<boolean>('open', { default: false })
const expanded = ref<string | null>(null)
const { $lenis } = useNuxtApp()

watch(open, (v) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = v ? 'hidden' : ''
  v ? $lenis?.stop() : $lenis?.start()
})

const links = [
  { label: 'All services', to: '/services/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Our Work', to: '/work/' },
  { label: 'Resources', to: '/insights/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]
</script>

<template>
  <Teleport to="body">
  <Transition
    enter-active-class="transition duration-500 ease-(--ease-out-expo)" enter-from-class="opacity-0"
    leave-active-class="transition duration-300" leave-to-class="opacity-0"
  >
    <div
      v-show="open" id="mobile-menu"
      class="on-dark hex-texture fixed inset-x-0 bottom-0 top-(--header-h) z-[45] flex flex-col overflow-y-auto overscroll-contain bg-ink-900 text-paper-100 lg:hidden"
      role="dialog" aria-modal="true" aria-label="Site menu"
    >
      <nav class="container-x flex-1 py-6" aria-label="Mobile">
        <p class="eyebrow mb-2 text-mute-300">Services</p>
        <ul class="border-t border-ink-700">
          <li v-for="c in categories" :key="c.slug" class="border-b border-ink-700">
            <button
              type="button" class="flex w-full items-center justify-between py-4 text-left text-[1.35rem] font-medium tracking-[-.02em]"
              :aria-expanded="expanded === c.slug" @click="expanded = expanded === c.slug ? null : c.slug"
            >
              {{ c.navLabel }}
              <UiIcon :name="expanded === c.slug ? 'minus' : 'plus'" :size="20" class="text-signal-400" />
            </button>
            <ul v-if="expanded === c.slug" class="pb-4">
              <li><NuxtLink :to="categoryPath(c.slug)" class="block py-2 text-signal-400">Overview</NuxtLink></li>
              <li v-for="s in servicesIn(c.slug)" :key="s.slug">
                <NuxtLink :to="servicePath(s)" class="block py-2 text-mute-300 hover:text-paper-100">{{ s.navLabel || s.title }}</NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
        <ul class="mt-8 space-y-1">
          <li v-for="l in links" :key="l.to">
            <NuxtLink :to="l.to" class="block py-2 text-[1.6rem] font-medium tracking-[-.03em]">{{ l.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="container-x sticky bottom-0 border-t border-ink-700 bg-ink-900 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <UiButton to="/growth-audit/" variant="signal" class="w-full justify-between">Get a Free Growth Audit</UiButton>
        <a
          v-if="site.contact.whatsapp" :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener"
          class="mt-3 flex items-center justify-center gap-2 py-2 text-sm text-mute-300"
        ><UiIcon name="whatsapp" :size="18" /> Chat on WhatsApp</a>
      </div>
    </div>
  </Transition>
  </Teleport>
</template>
