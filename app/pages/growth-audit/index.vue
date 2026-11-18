<script setup lang="ts">
import { site } from '~/data/site'

definePageMeta({ theme: 'dark' })
usePageSeo({
  title: 'Free Amazon & Marketplace Growth Audit | Hive Ecommerce',
  description: 'Request a free growth audit of your Amazon, Walmart or marketplace business: a prioritized review of ads, listings and account health. No obligation.',
  path: '/growth-audit/',
  breadcrumbs: [{ name: 'Free Growth Audit', path: '/growth-audit/' }],
})

const receive = [
  { icon: 'target' as const, t: 'Advertising review', d: 'Campaign structure, wasted spend, bidding and TACoS trends.' },
  { icon: 'list' as const, t: 'Listing & SEO review', d: 'Keyword coverage, content quality and conversion gaps on top products.' },
  { icon: 'pulse' as const, t: 'Account health check', d: 'Policy risks, suppressed listings, stranded inventory and reimbursement opportunities.' },
  { icon: 'chart' as const, t: 'Prioritized plan', d: 'Opportunities ranked by impact and effort, plus a walkthrough call.' },
]
const next = [
  { t: 'You submit the form', d: 'It takes about a minute. Tell us where you sell and what you want to improve.' },
  { t: 'We confirm scope', d: 'A strategist replies, confirms what to review and how to share read-only access or reports.' },
  { t: 'We review your accounts', d: 'Specialists analyze advertising, listings, catalog and account health.' },
  { t: 'You get the plan', d: 'We walk you through findings on a call. The plan is yours to keep, whether or not you hire us.' },
]
const faqs = [
  { q: 'Is the audit really free?', a: 'Yes. The growth audit is free and comes with no obligation. It is how we show you how we think before you decide anything.' },
  { q: 'What access do you need?', a: 'Usually read-only user permissions in Seller Central or a few exported reports. We never need banking, tax or admin access for an audit.' },
  { q: 'Will you sign an NDA?', a: 'If you need a non-disclosure agreement before sharing any data, mention it in your request and we will agree terms with you before you grant access.' },
  { q: 'Which marketplaces can you audit?', a: 'Amazon (all major marketplaces), Walmart, Shopify, TikTok Shop, eBay, Etsy and WooCommerce stores.' },
]
</script>

<template>
  <div>
    <section data-hero class="on-dark relative overflow-hidden bg-ink-900 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5rem))] text-paper-100 lg:pb-0">
      <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-80" />
      <div aria-hidden="true" class="absolute -left-40 top-20 size-[600px] rounded-full bg-signal-400/10 blur-[130px]" />
      <div class="container-x relative grid gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
        <div class="lg:col-span-6">
          <UiBreadcrumbs :items="[{ name: 'Free Growth Audit', path: '/growth-audit/' }]" dark class="mb-10" />
          <p class="eyebrow mb-6 text-signal-400">Free growth audit</p>
          <UiSplitText tag="h1" text="Find out exactly|where your *growth*|is leaking." class="text-display-lg [&_.serif-accent]:text-signal-400" />
          <p data-reveal class="mt-8 max-w-[48ch] text-lead text-mute-300">We review your advertising, listings and account health, then send a prioritized plan you can act on, with or without us.</p>
          <ul class="mt-12 grid gap-4 sm:grid-cols-2">
            <li v-for="(r, i) in receive" :key="r.t" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-md border border-ink-700 bg-ink-800/70 p-5">
              <UiIcon :name="r.icon" class="text-signal-400" />
              <p class="mt-4 font-medium">{{ r.t }}</p>
              <p class="mt-1 text-sm text-mute-300">{{ r.d }}</p>
            </li>
          </ul>
          <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mute-300">
            <li class="flex items-center gap-2"><UiIcon name="check" :size="16" class="text-signal-400" />No obligation</li>
            <li class="flex items-center gap-2"><UiIcon name="lock" :size="16" class="text-signal-400" />Read-only access</li>
            <li class="flex items-center gap-2"><UiIcon name="clock" :size="16" class="text-signal-400" />{{ site.contact.responseTime }}</li>
          </ul>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="rounded-lg bg-paper-100 p-6 text-ink-900 shadow-(--shadow-float) md:p-9 lg:sticky lg:top-28">
            <FormAuditForm />
          </div>
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-100" aria-labelledby="next-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">What happens next</p>
        <UiSplitText id="next-title" tag="h2" text="Simple, fast and *no-pressure.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
        <ol class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4" role="list">
          <li v-for="(s, i) in next" :key="s.t" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-lg border border-paper-300 bg-paper-50 p-7">
            <span class="hex-clip grid h-12 w-[42px] place-items-center bg-ink-900 font-mono text-sm text-signal-400">0{{ i + 1 }}</span>
            <h3 class="mt-6 text-[1.25rem] font-medium tracking-[-.02em]">{{ s.t }}</h3>
            <p class="mt-2 text-mute-500">{{ s.d }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section-y bg-paper-200" aria-labelledby="afaq-title">
      <div class="container-x grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-4"><h2 id="afaq-title" class="text-h2">Audit FAQs</h2></div>
        <div class="lg:col-span-8"><UiFaqList :items="faqs" /></div>
      </div>
    </section>
  </div>
</template>
