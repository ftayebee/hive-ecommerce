<script setup lang="ts">
/**
 * Inner-page opening chapter. The organism (in the page's form) sits to the
 * right; type runs large on the left. `ink` turns it into a night chapter.
 */
withDefaults(defineProps<{
  title: string; kicker?: string; intro?: string; crumbs?: { name: string; path: string }[]
  ink?: boolean; index?: string; stage?: string; display?: 'caps' | 'sentence'
}>(), { index: 'Intro', display: 'caps' })
</script>

<template>
  <section
    data-hero :data-stage="stage || (ink ? 'pageHeroInk' : 'pageHero')" :data-index="index"
    class="relative flex min-h-[88svh] flex-col justify-end gx pb-[clamp(3rem,7vw,6rem)] pt-[calc(var(--bar)+8vh)]"
    :class="ink && 'chapter-ink'"
  >
    <UiCrumbs v-if="crumbs?.length" :items="crumbs" class="absolute left-(--gx) top-[calc(var(--bar)+1.5rem)]" />
    <p v-if="kicker" data-reveal style="--d:.2s" class="kicker mb-6" :class="ink ? 'text-chloro' : 'text-deep'">{{ kicker }}</p>
    <UiRise
      tag="h1" :text="title" :accent="ink ? 'text-chloro' : 'text-deep'"
      class="relative z-10 max-w-[18ch] lg:max-w-[62%]"
      :class="display === 'caps' ? 'd-xl text-[clamp(3rem,8vw,8.6rem)]!' : 'font-display text-[clamp(2.5rem,5.6vw,5.8rem)] font-extrabold leading-[.95] tracking-[-.035em]'"
    />
    <div class="relative z-10 mt-10 grid gap-8 md:grid-cols-12 md:items-end">
      <p v-if="intro" data-reveal style="--d:.5s" class="lede max-w-[46ch] md:col-span-6" :class="ink ? 'text-mute-d' : 'text-mute'">{{ intro }}</p>
      <div v-if="$slots.actions" data-reveal style="--d:.6s" class="flex flex-wrap gap-2 md:col-span-6 md:justify-end"><slot name="actions" /></div>
    </div>
    <slot />
  </section>
</template>
