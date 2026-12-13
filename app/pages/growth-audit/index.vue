<script setup lang="ts">
import { site } from '~/data/site'
useStageContext({ form: 'amazon', seed: 0.5 })
usePageSeo({
  title: 'Free Amazon & Marketplace Growth Audit | Hive Ecommerce',
  description: 'Request a free growth audit of your Amazon, Walmart or marketplace business: a prioritized review of ads, listings and account health. No obligation.',
  path: '/growth-audit/', breadcrumbs: [{ name: 'Free Growth Audit', path: '/growth-audit/' }],
})
const receive = [
  ['Advertising review', 'Campaign structure, wasted spend, bidding and TACoS trends.'],
  ['Listing & SEO review', 'Keyword coverage, content quality and conversion gaps on top products.'],
  ['Account health check', 'Policy risks, suppressed listings, stranded inventory and reimbursement opportunities.'],
  ['A prioritised plan', 'Opportunities ranked by impact and effort, plus a walkthrough call.'],
]
const next = [
  ['You submit the form', 'About a minute. Tell us where you sell and what you want to improve.'],
  ['We confirm scope', 'A strategist replies and confirms how to share read-only access or reports.'],
  ['We review your accounts', 'Specialists analyse advertising, listings, catalog and account health.'],
  ['You get the plan', 'We walk you through it on a call. It’s yours to keep, whether or not you hire us.'],
]
const faqs = [
  { q: 'Is the audit really free?', a: 'Yes. It’s free and comes with no obligation. It is how we show you how we think before you decide anything.' },
  { q: 'What access do you need?', a: 'Usually read-only user permissions in Seller Central or a few exported reports. We never need banking, tax or admin access for an audit.' },
  { q: 'Can we sign an NDA first?', a: 'If you need a non-disclosure agreement before sharing data, mention it in your request and we will agree terms before you grant access.' },
  { q: 'Which marketplaces can you audit?', a: 'Amazon (all major marketplaces), Walmart, Shopify, TikTok Shop, eBay, Etsy and WooCommerce stores.' },
]
</script>

<template>
  <div>
    <section data-hero data-stage="solution" data-index="Request" class="chapter-ink relative pt-[calc(var(--bar)+6vh)]" aria-labelledby="ga-h">
      <div class="wrap grid gap-14 pb-[var(--sy)] lg:grid-cols-12">
        <div class="lg:col-span-6">
          <UiCrumbs :items="[{ name: 'Free Growth Audit', path: '/growth-audit/' }]" class="mb-10" />
          <p class="kicker mb-6 text-chloro" data-reveal style="--d:.2s">Free growth audit</p>
          <UiRise id="ga-h" tag="h1" text="Find where your|growth is *leaking.*" class="d-xl" accent="text-chloro" />
          <p class="lede mt-8 max-w-[46ch] text-mute-d" data-reveal style="--d:.5s">We review your advertising, listings and account health, then send a prioritised plan you can act on, with or without us.</p>
          <dl class="mt-12 grid gap-x-8 sm:grid-cols-2">
            <div v-for="r in receive" :key="r[0]" class="border-t border-rule-d py-5" data-reveal><dt class="d-sm">{{ r[0] }}</dt><dd class="mt-2 text-mute-d">{{ r[1] }}</dd></div>
          </dl>
          <p class="mt-6 text-sm text-mute-d" data-reveal>No obligation · Read-only access · {{ site.contact.responseTime }}</p>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="on-paper bg-bone p-6 text-ink md:p-10 lg:sticky lg:top-24"><FormLeadForm form-key="growth-audit" heading="Request your free audit" step-note="About a minute. Step 2 is optional." /></div>
        </div>
      </div>
    </section>

    <section data-stage="steps" data-index="Next" class="sy wrap" aria-labelledby="next-h">
      <UiRise id="next-h" text="Simple, fast,|*no pressure.*" class="d-md" accent="text-deep" />
      <ol class="mt-12 grid gap-8 md:grid-cols-4" role="list">
        <li v-for="(s, i) in next" :key="s[0]" class="border-t-2 border-ink pt-5" data-reveal :style="{ '--d': `${i * 0.06}s` }"><p class="meta text-mute">0{{ i + 1 }}</p><h3 class="d-sm mt-2">{{ s[0] }}</h3><p class="mt-2 text-mute">{{ s[1] }}</p></li>
      </ol>
    </section>
    <BlocksFaqChapter :items="faqs" title="Audit|*questions.*" />
  </div>
</template>
