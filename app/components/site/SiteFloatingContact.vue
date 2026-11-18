<script setup lang="ts">
import { site } from '~/data/site'

/** Floating quick-contact: WhatsApp if configured, otherwise the contact page. Appears after scrolling. */
const route = useRoute()
const show = ref(false)
const hideOn = ['/growth-audit/', '/contact/']
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight
  show.value = scrollY > Math.min(700, max * 0.3) && scrollY < max - 160
}
onMounted(() => { onScroll(); addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => removeEventListener('scroll', onScroll))
const visible = computed(() => show.value && !hideOn.some(p => `${route.path.replace(/\/$/, '')}/`.startsWith(p)))
const href = computed(() => (site.contact.whatsapp
  ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent('Hi Hive Ecommerce, I would like to talk about growing my store.')}`
  : null))
</script>

<template>
  <Transition enter-active-class="transition duration-500 ease-(--ease-out-expo)" enter-from-class="translate-y-6 opacity-0" leave-active-class="transition duration-300" leave-to-class="translate-y-6 opacity-0">
    <div v-if="visible" class="fixed bottom-5 right-5 z-40 pb-[env(safe-area-inset-bottom)]">
      <a
        v-if="href" :href="href" target="_blank" rel="noopener"
        class="flex items-center gap-2 rounded-full bg-ink-900 py-2 pl-2 pr-5 text-sm font-medium text-paper-100 shadow-(--shadow-float) transition-transform hover:-translate-y-0.5"
        data-track="whatsapp_click"
      >
        <span class="grid size-9 place-items-center rounded-full bg-signal-400 text-ink-900"><UiIcon name="whatsapp" :size="18" /></span>
        Chat with us
      </a>
      <NuxtLink
        v-else to="/contact/"
        class="flex items-center gap-2 rounded-full bg-ink-900 py-2 pl-2 pr-5 text-sm font-medium text-paper-100 shadow-(--shadow-float) transition-transform hover:-translate-y-0.5"
      >
        <span class="grid size-9 place-items-center rounded-full bg-signal-400 text-ink-900"><UiIcon name="message" :size="18" /></span>
        Talk to us
      </NuxtLink>
    </div>
  </Transition>
</template>
