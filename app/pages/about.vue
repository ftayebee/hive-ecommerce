<script setup lang="ts">
import { site } from '~/data/site'
import { processSteps } from '~/data/process'

usePageSeo({
  title: 'About Hive Ecommerce: Your eCommerce Growth Partner',
  description: 'Hive Ecommerce is an eCommerce growth partner for marketplace brands. Learn how we work, what we believe and how we keep your accounts safe and growing.',
  path: '/about/',
  breadcrumbs: [{ name: 'About', path: '/about/' }],
})

const values = [
  { t: 'Clarity over noise', d: 'Plain-language reporting, named owners and no vanity metrics.' },
  { t: 'Evidence first', d: 'Recommendations come from your data. Public claims come with proof.' },
  { t: 'Connected thinking', d: 'Advertising, content, creative and operations are planned together.' },
  { t: 'Partnership', d: 'We work as an extension of your team, with shared goals and shared dashboards.' },
  { t: 'Craft', d: 'Creative and technical work built to a premium standard, never templated.' },
  { t: 'Momentum', d: 'Short feedback loops, fast execution and visible weekly progress.' },
]
const capabilities = [
  { icon: 'compass' as const, t: 'Growth strategists', d: 'Own your plan, priorities and monthly business review.' },
  { icon: 'target' as const, t: 'Advertising specialists', d: 'Amazon Ads, Walmart Connect and TikTok Shop ads.' },
  { icon: 'list' as const, t: 'Listing & SEO specialists', d: 'Keyword research, copy, attributes and catalog health.' },
  { icon: 'palette' as const, t: 'Designers & creatives', d: 'Listing images, A+ Content, Brand Stores and packaging.' },
  { icon: 'factory' as const, t: 'Sourcing & operations', d: 'Suppliers, inspections, inventory and logistics coordination.' },
  { icon: 'code' as const, t: 'eCommerce developers', d: 'Shopify, WooCommerce, integrations and automation.' },
]
const promises = [
  { icon: 'lock' as const, t: 'Least-privilege access', d: 'We request only the Seller Central permissions a task needs. You can revoke access at any time.' },
  { icon: 'dashboard' as const, t: 'Nothing hidden', d: 'A weekly log of every change, and reports you can verify in your own account.' },
  { icon: 'shield' as const, t: 'Policy-safe tactics', d: 'No review manipulation, no black-hat ranking schemes, nothing that puts your account at risk.' },
  { icon: 'message' as const, t: 'Honest advice', d: 'If something isn’t worth doing, including hiring us for it, we’ll tell you.' },
]
</script>

<template>
  <div>
    <BlocksPageHero
      eyebrow="About Hive"
      title="We help brands grow|*without* losing control."
      intro="Hive Ecommerce is an eCommerce growth partner for brands selling on Amazon, Walmart and global marketplaces. We bring strategy, specialists and systems together, so growth is planned, measured and repeatable."
      :breadcrumbs="[{ name: 'About', path: '/about/' }]"
    />

    <section class="on-dark section-y bg-ink-900 text-paper-100" aria-labelledby="mission-title">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <p class="eyebrow mb-6 text-signal-400">Mission</p>
          <UiSplitText id="mission-title" tag="h2" text="Give every brand the team and systems to grow *profitably* across the world’s marketplaces." class="text-h2 [&_.serif-accent]:text-signal-400" />
        </div>
        <div class="lg:col-span-6 lg:col-start-7">
          <p class="eyebrow mb-6 text-signal-400">Vision</p>
          <p data-reveal class="text-lead text-mute-300">To be the most trusted operating partner for independent commerce brands: the team founders call first when they want to scale without losing control of their business.</p>
          <p class="eyebrow mb-6 mt-14 text-signal-400">Positioning</p>
          <p data-reveal class="text-lead text-mute-300">Unlike agencies that sell disconnected one-off tasks, Hive runs advertising, listings, creative and operations as one connected system, with transparent reporting and clear ownership.</p>
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-100" aria-labelledby="values-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">Values</p>
        <UiSplitText id="values-title" tag="h2" text="What we *stand* for." class="text-h2 [&_.serif-accent]:text-signal-700" />
        <div class="mt-14 grid gap-px overflow-hidden rounded-lg border border-paper-300 bg-paper-300 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(v, i) in values" :key="v.t" data-reveal :style="{ '--d': `${(i % 3) * 0.06}s` }" class="bg-paper-50 p-8">
            <p class="eyebrow text-mute-500">0{{ i + 1 }}</p>
            <h3 class="mt-8 text-h3">{{ v.t }}</h3>
            <p class="mt-2 text-mute-500">{{ v.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-200" aria-labelledby="team-title">
      <div class="container-x grid gap-14 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <p data-reveal class="eyebrow mb-6 text-signal-700">Team</p>
          <UiSplitText id="team-title" tag="h2" text="Specialists who work as *one* team." class="text-h2 [&_.serif-accent]:text-signal-700" />
          <p data-reveal class="mt-6 text-mute-500">Every account is led by a strategist who brings in the right specialists for each part of the plan.</p>
        </div>
        <div class="lg:col-span-8">
          <div v-if="site.team.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="m in site.team" :key="m.name" class="rounded-lg bg-paper-50 p-6">
              <img v-if="m.photo" :src="m.photo" :alt="m.name" class="hex-clip aspect-[7/8] w-24 object-cover" loading="lazy">
              <p class="mt-5 font-medium">{{ m.name }}</p>
              <p class="text-sm text-mute-500">{{ m.role }}</p>
            </div>
          </div>
          <div v-else class="grid gap-4 sm:grid-cols-2">
            <div v-for="(c, i) in capabilities" :key="c.t" data-reveal :style="{ '--d': `${(i % 2) * 0.06}s` }" class="flex gap-5 rounded-lg bg-paper-50 p-6">
              <UiHexTile :icon="c.icon" />
              <div>
                <h3 class="text-[1.2rem] font-medium tracking-[-.015em]">{{ c.t }}</h3>
                <p class="mt-1 text-mute-500">{{ c.d }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-y bg-paper-100" aria-labelledby="how-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-700">How we work</p>
        <UiSplitText id="how-title" tag="h2" text="The Hive operating *model.*" class="text-h2 [&_.serif-accent]:text-signal-700" />
        <ol class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4" role="list">
          <li v-for="(s, i) in processSteps" :key="s.n" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-lg border border-paper-300 bg-paper-50 p-7">
            <div class="flex items-center justify-between"><span class="font-mono text-sm text-signal-700">{{ s.n }}</span><UiHexTile :icon="s.icon" size="sm" /></div>
            <h3 class="mt-8 text-h3">{{ s.title }}</h3>
            <p class="mt-2 text-mute-500">{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="on-dark section-y bg-ink-900 text-paper-100" aria-labelledby="trust-title">
      <div class="container-x">
        <p data-reveal class="eyebrow mb-6 text-signal-400">Our commitments</p>
        <UiSplitText id="trust-title" tag="h2" text="Your account is your business.|We treat it *that* way." class="text-h2 [&_.serif-accent]:text-signal-400" />
        <div class="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div v-for="(p, i) in promises" :key="p.t" data-reveal :style="{ '--d': `${i * 0.06}s` }" class="rounded-lg border border-ink-700 bg-ink-800 p-7">
            <UiHexTile :icon="p.icon" tone="ink" />
            <h3 class="mt-8 text-[1.25rem] font-medium tracking-[-.02em]">{{ p.t }}</h3>
            <p class="mt-2 text-mute-300">{{ p.d }}</p>
          </div>
        </div>
        <div class="mt-14 grid gap-6 border-t border-ink-700 pt-10 md:grid-cols-2">
          <div>
            <p class="eyebrow text-mute-400">Markets we serve</p>
            <p class="mt-3 text-lead text-mute-300">{{ site.markets.join(' · ') }}</p>
          </div>
          <div>
            <p class="eyebrow text-mute-400">Marketplaces & platforms</p>
            <p class="mt-3 text-lead text-mute-300">{{ site.platforms.join(' · ') }}</p>
          </div>
        </div>
      </div>
    </section>

    <BlocksTestimonials />
    <BlocksCtaBand />
  </div>
</template>
