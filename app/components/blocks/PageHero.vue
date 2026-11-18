<script setup lang="ts">
/**
 * Inner-page hero. `dark` renders an ink chapter with hex texture.
 * Title supports *accent* words and `|` line breaks (see SplitText).
 */
withDefaults(defineProps<{
  title: string
  eyebrow?: string
  intro?: string
  dark?: boolean
  breadcrumbs?: { name: string; path: string }[]
  size?: 'lg' | 'md'
}>(), { size: 'lg' })
</script>

<template>
  <section
    data-hero
    class="relative overflow-hidden pt-[calc(var(--header-h)+clamp(3rem,8vw,7rem))] pb-[clamp(3.5rem,8vw,7rem)]"
    :class="dark ? 'on-dark hex-texture bg-ink-900 text-paper-100' : 'bg-paper-100'"
  >
    <div v-if="dark" aria-hidden="true" class="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-signal-400/10 blur-[120px]" />
    <div class="container-x relative">
      <UiBreadcrumbs v-if="breadcrumbs?.length" :items="breadcrumbs" :dark="dark" class="mb-10" />
      <p v-if="eyebrow" data-reveal class="eyebrow mb-6" :class="dark ? 'text-signal-400' : 'text-signal-700'">{{ eyebrow }}</p>
      <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
        <UiSplitText
          tag="h1" :text="title"
          class="lg:col-span-8"
          :class="[size === 'lg' ? 'text-display-lg' : 'text-h2', dark ? '[&_.serif-accent]:text-signal-400' : '[&_.serif-accent]:text-signal-700']"
        />
        <div class="lg:col-span-4">
          <p v-if="intro" data-reveal style="--d:.25s" class="text-lead" :class="dark ? 'text-mute-300' : 'text-mute-500'">{{ intro }}</p>
          <div v-if="$slots.actions" data-reveal style="--d:.35s" class="mt-8 flex flex-wrap gap-3"><slot name="actions" /></div>
        </div>
      </div>
      <slot />
    </div>
  </section>
</template>
