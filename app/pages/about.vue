<script setup lang="ts">
import { site } from '~/data/site'
import { processSteps } from '~/data/process'

useStageContext({ form: 'organism', seed: 0.31 })
usePageSeo({
  title: 'About Hive Ecommerce: Your eCommerce Growth Partner',
  description: 'Hive Ecommerce is an eCommerce growth partner for marketplace brands. Learn how we work, what we believe and how we keep your accounts safe and growing.',
  path: '/about/', breadcrumbs: [{ name: 'About', path: '/about/' }],
})
const values = [
  ['Clarity over noise', 'Plain-language reporting, named owners and no vanity metrics.'],
  ['Evidence first', 'Recommendations come from your data. Public claims come with proof.'],
  ['Connected thinking', 'Advertising, content, creative and operations are planned together.'],
  ['Partnership', 'We work as an extension of your team, with shared goals and dashboards.'],
  ['Craft', 'Creative and technical work built to a premium standard, never templated.'],
  ['Momentum', 'Short feedback loops, fast execution and visible weekly progress.'],
]
const roles = [
  ['Growth strategists', 'Own your plan, priorities and monthly business review.'],
  ['Advertising specialists', 'Amazon Ads, Walmart Connect and TikTok Shop ads.'],
  ['Listing & SEO specialists', 'Keyword research, copy, attributes and catalog health.'],
  ['Designers', 'Listing images, A+ content, Brand Stores and packaging.'],
  ['Sourcing & operations', 'Suppliers, inspections, inventory and logistics coordination.'],
  ['eCommerce developers', 'Shopify, WooCommerce, integrations and automation.'],
]
const promises = [
  ['Least-privilege access', 'We request only the Seller Central permissions a task needs. You can revoke access at any time.'],
  ['Nothing hidden', 'A weekly log of every change, and reports you can verify in your own account.'],
  ['Policy-safe tactics', 'No review manipulation and no black-hat ranking schemes. Nothing that puts your account at risk.'],
  ['Honest advice', 'If something isn’t worth doing, including hiring us for it, we’ll tell you.'],
]
</script>

<template>
  <div>
    <BlocksPageHead title="Many specialists.|*One* organism." kicker="About Hive" intro="Hive Ecommerce is an eCommerce growth partner for brands selling on Amazon, Walmart and global marketplaces. We bring strategy, specialists and systems together, so growth is planned, measured and repeatable." :crumbs="[{ name: 'About', path: '/about/' }]" />

    <section data-stage="essay" data-index="Mission" class="sy wrap grid gap-12 md:grid-cols-12" aria-label="Mission and vision">
      <p class="kicker md:col-span-2" data-reveal>Mission</p>
      <p class="essay md:col-span-8" data-reveal>Give every brand the team and systems to grow <span class="serif text-deep">profitably</span> across the world’s marketplaces, without losing control of the business.</p>
      <p class="kicker md:col-span-2 md:col-start-1" data-reveal>Vision</p>
      <p class="lede text-mute md:col-span-6" data-reveal>To be the operating partner independent commerce brands call first when they want to scale. Unlike agencies that sell disconnected one-off tasks, Hive runs advertising, listings, creative and operations as one connected system.</p>
    </section>

    <section data-stage="solution" data-index="Values" class="chapter-ink sy" aria-labelledby="val-h">
      <div class="wrap">
        <UiRise id="val-h" text="Six rules we *work* by." class="d-lg" accent="text-chloro" />
        <ol class="mt-14 grid gap-x-10 md:w-[64%] md:grid-cols-2" role="list">
          <li v-for="(v, i) in values" :key="v[0]" class="border-t border-rule-d py-6" data-reveal :style="{ '--d': `${(i % 2) * 0.06}s` }">
            <p class="meta text-mute-d">0{{ i + 1 }}</p><h3 class="d-sm mt-2">{{ v[0] }}</h3><p class="mt-2 text-mute-d">{{ v[1] }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section data-stage="deliver" data-index="Team" class="sy wrap grid gap-12 md:grid-cols-12" aria-labelledby="team-h">
      <div class="md:col-span-5 md:col-start-6">
        <p class="kicker mb-6" data-reveal>The team</p>
        <UiRise id="team-h" text="Every account, a *colony*|of specialists." class="d-md" accent="text-deep" />
        <p class="mt-6 text-mute" data-reveal>Each account is led by a strategist who brings in the right specialists for each part of the plan.</p>
      </div>
      <div class="md:col-span-7 md:col-start-6">
        <div v-if="site.team.length" class="grid gap-6 sm:grid-cols-3">
          <div v-for="m in site.team" :key="m.name"><img v-if="m.photo" :src="m.photo" :alt="m.name" class="hexclip aspect-[7/8] w-24 object-cover" loading="lazy"><p class="mt-3 font-bold">{{ m.name }}</p><p class="text-sm text-mute">{{ m.role }}</p></div>
        </div>
        <ul v-else role="list">
          <li v-for="r in roles" :key="r[0]" class="grid gap-1 border-t border-rule py-4 sm:grid-cols-[14rem_1fr]" data-reveal><span class="d-sm">{{ r[0] }}</span><span class="text-mute">{{ r[1] }}</span></li>
        </ul>
      </div>
    </section>

    <section data-stage="steps" data-index="Model" class="sy wrap" aria-labelledby="model-h">
      <UiRise id="model-h" text="The Hive *lifecycle.*" class="d-md" accent="text-deep" />
      <ol class="mt-12 grid gap-8 md:grid-cols-5" role="list">
        <li v-for="p in processSteps" :key="p.n" class="border-t-2 border-ink pt-5" data-reveal><p class="meta text-mute">{{ p.n }} · {{ p.verb }}</p><h3 class="d-sm mt-2">{{ p.title }}</h3><p class="mt-2 text-[.95rem] text-mute">{{ p.text }}</p></li>
      </ol>
    </section>

    <section data-stage="quietInk" data-index="Commitments" class="chapter-ink sy" aria-labelledby="com-h">
      <div class="wrap">
        <UiRise id="com-h" text="Your account is your business.|We treat it *that* way." class="d-md" accent="text-chloro" />
        <div class="mt-12 grid gap-x-10 md:w-[78%] md:grid-cols-2">
          <div v-for="p in promises" :key="p[0]" class="border-t border-rule-d py-6" data-reveal><h3 class="d-sm">{{ p[0] }}</h3><p class="mt-2 text-mute-d">{{ p[1] }}</p></div>
        </div>
        <p class="mt-12 text-mute-d" data-reveal>Markets: {{ site.markets.join(' · ') }} · Platforms: {{ site.platforms.join(' · ') }}</p>
      </div>
    </section>
    <BlocksCtaGrow />
  </div>
</template>
