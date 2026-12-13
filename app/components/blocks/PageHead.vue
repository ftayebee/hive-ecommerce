<script setup lang="ts">
/**
 * Inner-page opening chapter in the home ("hx") voice: centred eyebrow pill,
 * navy headline with green accent words, lede and actions, with the hive floor
 * glowing underneath (stage preset `hxPageHero`). `ink` turns it into a dark panel.
 * `display` is kept for callers; both values now render the same headline style.
 */
withDefaults(defineProps<{
  title: string; kicker?: string; intro?: string; crumbs?: { name: string; path: string }[]
  ink?: boolean; index?: string; stage?: string; display?: 'caps' | 'sentence'
}>(), { index: 'Intro', display: 'caps' })
</script>

<template>
  <section
    data-hero :data-stage="stage || (ink ? 'pageHeroInk' : 'pageHero')" :data-index="index"
    class="relative flex min-h-[82svh] flex-col items-center px-5 pb-[clamp(9rem,26vh,16rem)] pt-[calc(var(--bar)+clamp(3rem,9vh,6rem))] text-center sm:px-10"
    :class="ink && 'chapter-ink'"
  >
    <div v-if="!ink" class="pointer-events-none absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(55%_60%_at_50%_38%,var(--color-cream)_40%,rgb(247_248_242/.7)_64%,transparent_100%)]" aria-hidden="true" />
    <UiCrumbs v-if="crumbs?.length" :items="crumbs" class="relative mb-7 text-slate" />
    <p v-if="kicker" data-reveal style="--d:.1s" class="relative hx-eyebrow hx-eyebrow-dot rounded-full bg-white/70 px-4 py-2 shadow-[0_0_0_1px_rgb(19_37_58/.07)] backdrop-blur max-sm:text-[.62rem] max-sm:tracking-[.1em]">{{ kicker }}</p>
    <UiRise tag="h1" :text="title" class="d-xl relative z-10 mt-7 max-w-[20ch]" />
    <p v-if="intro" data-reveal style="--d:.45s" class="hx-lede relative z-10 mx-auto mt-6 max-w-[52ch]">{{ intro }}</p>
    <div v-if="$slots.actions" data-reveal style="--d:.6s" class="relative z-10 mt-9 flex flex-wrap justify-center gap-3"><slot name="actions" /></div>
    <div v-if="$slots.default" class="relative z-10 w-full max-w-[1240px]"><slot /></div>
  </section>
</template>
