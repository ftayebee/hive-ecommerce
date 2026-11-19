<script setup lang="ts">
import type { FaqItem } from '~/types/content'
const props = withDefaults(defineProps<{ items: FaqItem[]; light?: boolean; schema?: boolean }>(), { schema: true })
const open = ref<number | null>(null)
const uid = useId()
if (props.schema && props.items.length) {
  useSchemaOrg([{ '@type': 'FAQPage', mainEntity: props.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }])
}
</script>

<template>
  <ol class="border-t" :class="light ? 'border-rule-d' : 'border-rule'">
    <li v-for="(f, i) in items" :key="f.q" class="border-b" :class="light ? 'border-rule-d' : 'border-rule'">
      <h3>
        <button
          :id="`${uid}-q${i}`" type="button" class="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 text-left"
          :aria-expanded="open === i" :aria-controls="`${uid}-a${i}`" @click="open = open === i ? null : i"
        >
          <span class="meta" :class="light ? 'text-mute-d' : 'text-mute'">{{ String(i + 1).padStart(2, '0') }}</span>
          <span class="d-sm transition-transform duration-500 ease-(--ease-organic) group-hover:translate-x-1.5">{{ f.q }}</span>
          <span class="relative grid size-8 place-items-center rounded-full transition-colors" :class="open === i ? (light ? 'bg-chloro text-ink' : 'bg-ink text-bone') : (light ? 'shadow-[inset_0_0_0_1px_var(--color-rule-d)]' : 'shadow-[inset_0_0_0_1px_var(--color-rule)]')">
            <UiIcon :name="open === i ? 'minus' : 'plus'" :size="15" :stroke="2" />
          </span>
        </button>
      </h3>
      <div :id="`${uid}-a${i}`" role="region" :aria-labelledby="`${uid}-q${i}`" class="grid transition-[grid-template-rows] duration-700 ease-(--ease-organic)" :class="open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'">
        <div class="overflow-hidden"><p class="max-w-[64ch] pb-8 pl-16 pr-10 lede" :class="light ? 'text-mute-d' : 'text-mute'">{{ f.a }}</p></div>
      </div>
    </li>
  </ol>
</template>
