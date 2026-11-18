<script setup lang="ts">
import { site } from '~/data/site'

usePageSeo({
  title: 'Contact Hive Ecommerce: Talk to an eCommerce Strategist',
  description: 'Contact Hive Ecommerce about Amazon, Walmart and marketplace growth. Send a message, request a free growth audit or book a consultation with a strategist.',
  path: '/contact/',
  breadcrumbs: [{ name: 'Contact', path: '/contact/' }],
})

const faqs = [
  { q: 'How quickly will you reply?', a: site.contact.responseTime + ' If your account has an urgent health issue, say so in your message and we will prioritize it.' },
  { q: 'Do you work with brands outside the United States?', a: 'Yes. We work with brands in the US, UK, Canada, the European Union, Australia and other markets, and schedule calls across time zones.' },
  { q: 'Is there a minimum budget or contract length?', a: 'It depends on the scope. After a short conversation or audit, we recommend the right engagement model and put scope, fees and terms in writing before any work starts.' },
]
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="Contact"
      title="Let’s talk about|your *growth.*"
      intro="Tell us where you sell and what you want to change. A strategist will reply with practical next steps, not a sales script."
      :breadcrumbs="[{ name: 'Contact', path: '/contact/' }]"
    />

    <section class="bg-paper-100 pb-[var(--section-y)]">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="rounded-lg border border-paper-300 bg-paper-50 p-6 md:p-10">
            <h2 class="text-[1.5rem] font-medium tracking-[-.02em]">Send us a message</h2>
            <p class="mb-8 mt-2 text-mute-500">Fields marked * are required.</p>
            <FormContactForm />
          </div>
        </div>
        <aside class="space-y-4 lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach us">
          <NuxtLink to="/growth-audit/" class="on-dark group block rounded-lg bg-ink-900 p-7 text-paper-100">
            <UiHexTile icon="audit" tone="signal" />
            <p class="mt-6 text-h3">Request a free growth audit</p>
            <p class="mt-2 text-mute-300">We review your accounts and send a prioritized plan.</p>
            <span class="mt-5 inline-flex items-center gap-2 font-medium text-signal-400">Start the audit <UiIcon name="arrow-right" :size="16" class="transition-transform group-hover:translate-x-1" /></span>
          </NuxtLink>
          <a v-if="site.contact.bookingUrl" :href="site.contact.bookingUrl" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-lg border border-paper-300 bg-paper-50 p-6 hover:border-ink-900" data-track="booking_click">
            <UiHexTile icon="calendar" size="sm" /><span><span class="block font-medium">Book a consultation</span><span class="text-sm text-mute-500">Pick a time that suits you</span></span>
          </a>
          <a v-if="site.contact.whatsapp" :href="`https://wa.me/${site.contact.whatsapp}`" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-lg border border-paper-300 bg-paper-50 p-6 hover:border-ink-900" data-track="whatsapp_click">
            <UiHexTile icon="message" size="sm" /><span><span class="block font-medium">WhatsApp</span><span class="text-sm text-mute-500">Quick questions, fast replies</span></span>
          </a>
          <a v-if="site.contact.email" :href="`mailto:${site.contact.email}`" class="flex items-center gap-4 rounded-lg border border-paper-300 bg-paper-50 p-6 hover:border-ink-900">
            <UiHexTile icon="message" size="sm" /><span><span class="block font-medium">Email</span><span class="text-sm text-mute-500">{{ site.contact.email }}</span></span>
          </a>
          <div class="rounded-lg border border-paper-300 bg-paper-50 p-6">
            <p class="eyebrow text-mute-500">Working hours</p>
            <p class="mt-3">{{ site.contact.hours }}</p>
            <p v-if="site.contact.address" class="mt-4 text-mute-500">
              {{ site.contact.address.street }}, {{ site.contact.address.city }}<template v-if="site.contact.address.region">, {{ site.contact.address.region }}</template> {{ site.contact.address.postalCode }}, {{ site.contact.address.country }}
            </p>
          </div>
        </aside>
      </div>
    </section>

    <section class="section-y bg-paper-200" aria-labelledby="cfaq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4"><h2 id="cfaq-title" class="text-h2">Before you reach out</h2></div>
        <div class="lg:col-span-8"><UiFaqList :items="faqs" /></div>
      </div>
    </section>
  </div>
</template>
