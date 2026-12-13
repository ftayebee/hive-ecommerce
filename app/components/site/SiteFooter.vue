<script setup lang="ts">
import { categories, categoryPath } from '~/data/catalog'
import { site } from '~/data/site'
const year = new Date().getFullYear()
const company = [
  { label: 'About', to: '/about/' }, { label: 'Work', to: '/work/' }, { label: 'Industries', to: '/industries/' },
  { label: 'Insights', to: '/insights/' }, { label: 'Contact', to: '/contact/' }, { label: 'Free growth audit', to: '/growth-audit/' },
]
const socials = computed(() => ([['linkedin', site.social.linkedin, 'LinkedIn'], ['youtube', site.social.youtube, 'YouTube'], ['instagram', site.social.instagram, 'Instagram'], ['x', site.social.x, 'X']] as const).filter(s => !!s[1]))
</script>

<template>
  <footer class="chapter-ink relative" data-stage="footer" aria-labelledby="ft">
    <h2 id="ft" class="sr-only">Footer</h2>
    <div class="wrap pt-[var(--sy)]">
      <p class="d-lg max-w-[14ch]">Sell everywhere. <span class="serif text-chloro">Grow as one.</span></p>
      <div class="mt-20 grid gap-12 border-t border-rule-d pt-10 md:grid-cols-12">
        <div class="md:col-span-4">
          <SiteLogo on-dark />
          <p class="mt-5 max-w-[34ch] text-mute-d">{{ site.description }}</p>
        </div>
        <nav class="grid grid-cols-2 gap-10 md:col-span-8 md:grid-cols-3" aria-label="Footer">
          <div>
            <p class="kicker mb-4 text-mute-d">Solution lines</p>
            <ul class="space-y-2.5"><li v-for="c in categories" :key="c.slug"><NuxtLink :to="categoryPath(c.slug)" class="hover:text-chloro">{{ c.navLabel }}</NuxtLink></li></ul>
          </div>
          <div>
            <p class="kicker mb-4 text-mute-d">Company</p>
            <ul class="space-y-2.5"><li v-for="l in company" :key="l.to"><NuxtLink :to="l.to" class="hover:text-chloro">{{ l.label }}</NuxtLink></li></ul>
          </div>
          <div class="col-span-2 md:col-span-1">
            <p class="kicker mb-4 text-mute-d">Contact</p>
            <ul class="space-y-2.5 text-mute-d">
              <li v-if="site.contact.email"><a :href="`mailto:${site.contact.email}`" class="hover:text-bone">{{ site.contact.email }}</a></li>
              <li v-if="site.contact.whatsapp"><a :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener" class="hover:text-bone">WhatsApp</a></li>
              <li v-if="site.contact.phone"><a :href="`tel:${site.contact.phone.replace(/\s/g, '')}`" class="hover:text-bone">{{ site.contact.phone }}</a></li>
              <li><NuxtLink to="/contact/" class="hover:text-bone">Contact form</NuxtLink></li>
              <li class="text-sm">{{ site.contact.hours }}</li>
            </ul>
            <ul v-if="socials.length" class="mt-5 flex gap-2">
              <li v-for="s in socials" :key="s[0]"><a :href="s[1]!" target="_blank" rel="noopener" :aria-label="s[2]" class="grid size-10 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--color-rule-d)] hover:bg-chloro hover:text-ink"><UiIcon :name="s[0]" :size="17" /></a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="mt-16 flex flex-col gap-4 border-t border-rule-d py-7 text-sm text-mute-d md:flex-row md:items-center md:justify-between">
        <p>© {{ year }} {{ site.legalName || site.name }} · Markets: {{ site.markets.join(', ') }}</p>
        <ul class="flex flex-wrap gap-x-6 gap-y-2">
          <li><NuxtLink to="/privacy-policy/" class="hover:text-bone">Privacy</NuxtLink></li>
          <li><NuxtLink to="/terms/" class="hover:text-bone">Terms</NuxtLink></li>
          <li><NuxtLink to="/cookie-policy/" class="hover:text-bone">Cookies</NuxtLink></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
