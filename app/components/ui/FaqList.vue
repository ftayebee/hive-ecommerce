<script setup lang="ts">
import type { FaqItem } from '~/types/content'

const props = withDefaults(defineProps<{ items: FaqItem[]; dark?: boolean; schema?: boolean }>(), { schema: true })
const open = ref<number | null>(0)
const uid = useId()

if (props.schema && props.items.length) {
  useSchemaOrg([
    {
      '@type': 'FAQPage',
      mainEntity: props.items.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ])
}
</script>

<template>
  <div class="border-t" :class="dark ? 'border-ink-700' : 'border-paper-300'">
    <div v-for="(f, i) in items" :key="f.q" class="border-b" :class="dark ? 'border-ink-700' : 'border-paper-300'">
      <h3>
        <button
          :id="`${uid}-q${i}`"
          type="button"
          class="group flex w-full items-start justify-between gap-6 py-6 text-left text-[1.15rem] font-medium leading-snug tracking-[-.015em] md:text-[1.3rem]"
          :aria-expanded="open === i"
          :aria-controls="`${uid}-a${i}`"
          @click="open = open === i ? null : i"
        >
          <span class="transition-colors" :class="dark ? 'group-hover:text-signal-400' : 'group-hover:text-signal-700'">{{ f.q }}</span>
          <span
            class="hex-clip mt-0.5 grid h-8 w-7 shrink-0 place-items-center transition-[transform,background-color] duration-500 ease-(--ease-out-expo)"
            :class="[open === i ? 'rotate-90' : '', dark ? 'bg-ink-800 text-signal-400' : 'bg-paper-200 text-ink-900', open === i && (dark ? 'bg-signal-400! text-ink-900!' : 'bg-ink-900! text-paper-100!')]"
          >
            <UiIcon :name="open === i ? 'minus' : 'plus'" :size="16" :stroke="2" />
          </span>
        </button>
      </h3>
      <div
        :id="`${uid}-a${i}`"
        role="region"
        :aria-labelledby="`${uid}-q${i}`"
        class="grid transition-[grid-template-rows] duration-500 ease-(--ease-out-expo)"
        :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
      >
        <div class="overflow-hidden">
          <p class="max-w-[68ch] pb-7 pr-10" :class="dark ? 'text-mute-300' : 'text-mute-500'">{{ f.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
