<script setup lang="ts">
import { site } from '~/data/site'
useStageContext({ form: 'organism', seed: 0.62 })
usePageSeo({
  title: 'Contact Hive Ecommerce: Talk to an eCommerce Strategist',
  description: 'Contact Hive Ecommerce about Amazon, Walmart and marketplace growth. Send a message, request a free growth audit or book a consultation with a strategist.',
  path: '/contact/', breadcrumbs: [{ name: 'Contact', path: '/contact/' }],
})
const faqs = [
  { q: 'How quickly will you reply?', a: `${site.contact.responseTime} If your account has an urgent health issue, say so and we’ll prioritise it.` },
  { q: 'Do you work with brands outside the United States?', a: 'Yes. We work with brands in the US, UK, Canada, the European Union, Australia and other markets, and schedule calls across time zones.' },
  { q: 'Is there a minimum budget or contract length?', a: 'It depends on scope. After a short conversation or audit we recommend the right engagement model and put scope, fees and terms in writing before any work starts.' },
]
</script>

<template>
  <div>
    <BlocksPageHead title="Say *hello.*" kicker="Contact" intro="Tell us where you sell and what you want to change. A strategist will reply with practical next steps, not a sales script." :crumbs="[{ name: 'Contact', path: '/contact/' }]" />
    <section data-stage="quiet" data-index="Message" class="wrap grid gap-16 pb-[var(--sy)] md:grid-cols-12" aria-label="Contact form and channels">
      <div class="md:col-span-7"><FormLeadForm form-key="contact" /></div>
      <aside class="md:col-span-4 md:col-start-9" aria-label="Other ways to reach us">
        <NuxtLink to="/growth-audit/" class="ink group block p-7" data-cursor="Start">
          <p class="kicker text-chloro">Recommended</p>
          <p class="d-sm mt-4">Request a free growth audit</p>
          <p class="mt-2 text-mute-d">We review your accounts and send a prioritised plan.</p>
          <span class="mt-5 inline-flex items-center gap-2 text-chloro">Start <UiIcon name="arrow" :size="16" class="transition-transform group-hover:translate-x-1" /></span>
        </NuxtLink>
        <ul class="mt-8 divide-y divide-rule border-y border-rule text-[1.02rem]">
          <li v-if="site.contact.bookingUrl"><a :href="site.contact.bookingUrl" target="_blank" rel="noopener" class="flex items-center justify-between py-4 hover:text-deep" data-track="booking_click">Book a consultation <UiIcon name="calendar" :size="18" /></a></li>
          <li v-if="site.contact.whatsapp"><a :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener" class="flex items-center justify-between py-4 hover:text-deep" data-track="whatsapp_click">WhatsApp <UiIcon name="whatsapp" :size="18" /></a></li>
          <li v-if="site.contact.email"><a :href="`mailto:${site.contact.email}`" class="flex items-center justify-between py-4 hover:text-deep">{{ site.contact.email }} <UiIcon name="mail" :size="18" /></a></li>
          <li class="py-4 text-mute">{{ site.contact.hours }}</li>
          <li v-if="site.contact.address" class="py-4 text-mute">{{ site.contact.address.street }}, {{ site.contact.address.city }} {{ site.contact.address.postalCode }}, {{ site.contact.address.country }}</li>
        </ul>
      </aside>
    </section>
    <BlocksFaqChapter :items="faqs" title="Before you|*reach out.*" />
  </div>
</template>
