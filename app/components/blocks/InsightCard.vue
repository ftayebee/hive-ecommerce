<script setup lang="ts">
defineProps<{ post: { path: string; title: string; description: string; category: string; date: string; readingTime: number }; dark?: boolean }>()
const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
</script>

<template>
  <NuxtLink :to="`${post.path}/`" class="group flex h-full flex-col rounded-lg border p-7 transition-colors duration-500" :class="dark ? 'border-ink-700 hover:bg-ink-800' : 'border-paper-300 bg-paper-50 hover:border-ink-900'">
    <div class="flex items-center justify-between gap-4">
      <span class="eyebrow" :class="dark ? 'text-signal-400' : 'text-signal-700'">{{ post.category }}</span>
      <UiIcon name="arrow-up-right" :size="20" class="transition-transform duration-500 group-hover:rotate-45" />
    </div>
    <h3 class="mt-10 text-[1.45rem] font-medium leading-[1.15] tracking-[-.025em]">{{ post.title }}</h3>
    <p class="mt-3 line-clamp-3" :class="dark ? 'text-mute-300' : 'text-mute-500'">{{ post.description }}</p>
    <p class="eyebrow mt-auto pt-8" :class="dark ? 'text-mute-400' : 'text-mute-500'"><time :datetime="post.date">{{ fmt(post.date) }}</time> · {{ post.readingTime }} min read</p>
  </NuxtLink>
</template>
