<script setup lang="ts">
const { data: posts } = await useAsyncData('home-insights', () =>
  queryCollection('insights').where('approval', '=', 'approved').order('date', 'DESC').limit(3)
    .select('path', 'title', 'description', 'category', 'date', 'readingTime').all(),
)
</script>

<template>
  <section v-if="posts?.length" class="section-y bg-paper-100" aria-labelledby="ins-title">
    <div class="container-x">
      <div class="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p data-reveal class="eyebrow mb-6 text-signal-700">Insights</p>
          <UiSplitText id="ins-title" tag="h2" text="Practical thinking for|*marketplace* operators." class="text-h2 [&_.serif-accent]:text-signal-700" />
        </div>
        <UiButton data-reveal to="/insights/" variant="outline" size="sm">All insights</UiButton>
      </div>
      <div class="mt-14 grid gap-5 md:grid-cols-3">
        <BlocksInsightCard v-for="(p, i) in posts" :key="p.path" :post="p" data-reveal :style="{ '--d': `${i * 0.08}s` }" />
      </div>
    </div>
  </section>
</template>
