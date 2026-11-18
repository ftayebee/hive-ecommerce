<script setup lang="ts">
import { workItems } from '~/data/work-meta'
const featured = workItems.slice(0, 4)
</script>

<template>
  <section class="section-y bg-paper-100" aria-labelledby="work-title">
    <div class="container-x">
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <p data-reveal class="eyebrow mb-6 text-signal-700">Featured work</p>
          <UiSplitText id="work-title" tag="h2" text="Creative built to|*convert,* not just impress." class="text-h2 [&_.serif-accent]:text-signal-700" />
        </div>
        <div class="lg:col-span-4 lg:col-start-9">
          <p data-reveal class="text-lead text-mute-500">Listing images, A+ Content, Brand Stores and packaging, each briefed from search and conversion data.</p>
          <p data-reveal class="mt-4 text-sm text-mute-500">The projects below are labelled <strong class="font-medium text-ink-900">demo concepts</strong>. Client case studies will be published with permission.</p>
        </div>
      </div>
      <div class="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
        <BlocksWorkCard v-for="(w, i) in featured" :key="w.slug" :item="w" :index="i" data-reveal
          :class="[
            i === 0 && 'lg:col-span-7',
            i === 1 && 'lg:col-span-5 lg:mt-40',
            i === 2 && 'lg:col-span-5',
            i === 3 && 'lg:col-span-6 lg:col-start-7 lg:-mt-32',
          ]"
        />
      </div>
      <div class="mt-16 flex justify-center">
        <UiButton to="/work/" variant="outline">See all work</UiButton>
      </div>
    </div>
  </section>
</template>
