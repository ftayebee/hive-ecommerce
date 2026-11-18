<script setup lang="ts">
import { categories, categoryPath } from '~/data/catalog'
import { site } from '~/data/site'

const year = new Date().getFullYear()
const company = [
  { label: 'About', to: '/about/' },
  { label: 'Our Work', to: '/work/' },
  { label: 'Industries', to: '/industries/' },
  { label: 'Contact', to: '/contact/' },
]
const resources = [
  { label: 'Insights', to: '/insights/' },
  { label: 'Free Growth Audit', to: '/growth-audit/' },
  { label: 'All Services', to: '/services/' },
]
const socials = computed(() =>
  ([
    ['linkedin', site.social.linkedin, 'LinkedIn'],
    ['youtube', site.social.youtube, 'YouTube'],
    ['instagram', site.social.instagram, 'Instagram'],
    ['x-social', site.social.x, 'X'],
  ] as const).filter(s => !!s[1]),
)
</script>

<template>
  <footer class="on-dark relative overflow-hidden bg-ink-950 text-paper-100" aria-labelledby="footer-title">
    <h2 id="footer-title" class="sr-only">Site footer</h2>
    <div class="container-x pt-20 md:pt-28">
      <div class="grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <SiteLogo dark />
          <p class="mt-6 max-w-[34ch] text-mute-300">{{ site.description }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <UiButton to="/growth-audit/" variant="signal" size="sm">Free Growth Audit</UiButton>
            <UiButton v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" external variant="outline-dark" size="sm" :icon="false">Book a call</UiButton>
          </div>
        </div>

        <nav class="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8" aria-label="Footer">
          <div>
            <p class="eyebrow mb-5 text-mute-400">Solutions</p>
            <ul class="space-y-3 text-[.95rem]">
              <li v-for="c in categories" :key="c.slug">
                <NuxtLink :to="categoryPath(c.slug)" class="text-mute-300 transition-colors hover:text-paper-100">{{ c.navLabel }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <p class="eyebrow mb-5 text-mute-400">Company</p>
            <ul class="space-y-3 text-[.95rem]">
              <li v-for="l in company" :key="l.to"><NuxtLink :to="l.to" class="text-mute-300 transition-colors hover:text-paper-100">{{ l.label }}</NuxtLink></li>
            </ul>
            <p class="eyebrow mb-5 mt-10 text-mute-400">Resources</p>
            <ul class="space-y-3 text-[.95rem]">
              <li v-for="l in resources" :key="l.to"><NuxtLink :to="l.to" class="text-mute-300 transition-colors hover:text-paper-100">{{ l.label }}</NuxtLink></li>
            </ul>
          </div>
          <div class="col-span-2 sm:col-span-1">
            <p class="eyebrow mb-5 text-mute-400">Contact</p>
            <ul class="space-y-3 text-[.95rem] text-mute-300">
              <li v-if="site.contact.email"><a :href="`mailto:${site.contact.email}`" class="hover:text-paper-100">{{ site.contact.email }}</a></li>
              <li v-if="site.contact.whatsapp"><a :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener" class="hover:text-paper-100">WhatsApp</a></li>
              <li v-if="site.contact.phone"><a :href="`tel:${site.contact.phone.replace(/\s/g, '')}`" class="hover:text-paper-100">{{ site.contact.phone }}</a></li>
              <li><NuxtLink to="/contact/" class="hover:text-paper-100">Contact form</NuxtLink></li>
              <li class="pt-2 text-sm text-mute-400">{{ site.contact.hours }}</li>
            </ul>
            <ul v-if="socials.length" class="mt-6 flex gap-2">
              <li v-for="s in socials" :key="s[0]">
                <a :href="s[1]!" target="_blank" rel="noopener" :aria-label="s[2]" class="grid size-10 place-items-center rounded-full bg-ink-800 text-mute-300 transition-colors hover:bg-signal-400 hover:text-ink-900">
                  <UiIcon :name="s[0]" :size="18" />
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div class="mt-16 border-t border-ink-700 py-6">
        <p class="eyebrow text-mute-400">Markets we serve</p>
        <p class="mt-3 text-mute-300">{{ site.markets.join(' · ') }}</p>
      </div>
    </div>

    <div aria-hidden="true" class="pointer-events-none select-none overflow-hidden">
      <svg class="container-x block h-auto translate-y-[18%]" viewBox="0 0 1000 250" role="presentation" focusable="false">
        <text x="0" y="230" font-size="300" font-weight="500" letter-spacing="-18" fill="#19231D" font-family="Geist, sans-serif">hive<tspan fill="#243029" font-family="'Instrument Serif', serif" font-style="italic">.</tspan></text>
      </svg>
    </div>

    <div class="relative border-t border-ink-700 bg-ink-950">
      <div class="container-x flex flex-col gap-3 py-6 text-sm text-mute-400 md:flex-row md:items-center md:justify-between">
        <p>© {{ year }} {{ site.legalName || site.name }}. All rights reserved.</p>
        <ul class="flex flex-wrap gap-x-6 gap-y-2">
          <li><NuxtLink to="/privacy-policy/" class="hover:text-paper-100">Privacy Policy</NuxtLink></li>
          <li><NuxtLink to="/terms/" class="hover:text-paper-100">Terms &amp; Conditions</NuxtLink></li>
          <li><NuxtLink to="/cookie-policy/" class="hover:text-paper-100">Cookie Policy</NuxtLink></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
