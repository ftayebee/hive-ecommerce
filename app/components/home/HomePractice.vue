<template>
  <section data-stage="essay" data-index="Practice" class="sy wrap relative grid gap-y-14 md:grid-cols-12" aria-labelledby="practice-h">
    <p class="kicker md:col-span-2" data-reveal>02 / Practice</p>
    <div class="md:col-span-7">
      <h2 id="practice-h" class="sr-only">What Hive Ecommerce does</h2>
      <p class="essay" data-reveal>
        Growth isn’t a list of tasks. It’s an <span class="serif text-deep">organism</span>. Ads feed rank, rank feeds content, content feeds conversion, and stock keeps it all alive. We tend the whole thing.
      </p>
      <dl class="mt-16 grid gap-x-10 gap-y-10 sm:grid-cols-2">
        <div v-for="(c, i) in [
          { t: 'Marketplace strategy', d: 'Which channels, products and markets earn their place, and in what order.' },
          { t: 'Creative execution', d: 'Listings, A+ content, stores and packaging designed from search and buyer data.' },
          { t: 'Technology', d: 'Storefronts, integrations, automation and AI where it genuinely saves time.' },
          { t: 'Operations', d: 'Inventory, account health, reimbursements and reporting run like clockwork.' },
        ]" :key="c.t" data-reveal :style="{ '--d': `${i * 0.08}s` }" class="border-t border-rule pt-5">
          <dt class="d-sm">{{ c.t }}</dt>
          <dd class="mt-2 text-mute">{{ c.d }}</dd>
        </div>
      </dl>
    </div>
    <aside class="self-end md:col-span-3" data-reveal style="--d:.2s">
      <p class="serif text-[1.9rem] leading-[1.1] text-deep">“One team. One plan. One report.”</p>
      <p class="mt-4 text-mute">Strategists, advertising specialists, designers and operators share a single plan and dashboard. Every cell knows what the others are doing.</p>
    </aside>
  </section>
</template>
