<script setup lang="ts">
import { categories, categoryPath, servicesIn, servicePath } from '~/data/catalog'

/** Solution lines as an expanding editorial list (not a card wall). */
const active = ref(0)
</script>

<template>
  <section class="on-dark section-y relative overflow-hidden bg-ink-900 text-paper-100" aria-labelledby="services-title">
    <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-60" />
    <div class="container-x relative">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <p data-reveal class="eyebrow mb-6 text-signal-400">What we do</p>
          <UiSplitText id="services-title" tag="h2" text="Seven solution lines.|*One* connected system." class="text-h2 [&_.serif-accent]:text-signal-400" />
        </div>
        <div class="lg:col-span-4 lg:col-start-9">
          <p data-reveal class="text-lead text-mute-300">Start with the line you need most. Every engagement plugs into the same plan, reporting and team.</p>
          <UiButton data-reveal to="/services/" variant="outline-dark" size="sm" class="mt-6">All services</UiButton>
        </div>
      </div>

      <div class="mt-16 grid gap-10 lg:grid-cols-12">
        <ol class="border-t border-ink-700 lg:col-span-7" role="list">
          <li v-for="(c, i) in categories" :key="c.slug" class="border-b border-ink-700" @mouseenter="active = i">
            <div class="group">
              <button
                type="button"
                class="flex w-full items-center gap-5 py-6 text-left md:py-7"
                :aria-expanded="active === i"
                :aria-controls="`svc-panel-${c.slug}`"
                @click="active = i"
                @focus="active = i"
              >
                <span class="eyebrow w-8 text-mute-400">0{{ i + 1 }}</span>
                <span
                  class="flex-1 text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-none tracking-[-.035em] transition-[color,transform] duration-500 ease-(--ease-out-expo)"
                  :class="active === i ? 'translate-x-2 text-signal-400' : 'text-paper-100 group-hover:translate-x-2'"
                >{{ c.navLabel }}</span>
                <span class="hex-clip grid h-9 w-8 place-items-center transition-colors duration-500" :class="active === i ? 'bg-signal-400 text-ink-900' : 'bg-ink-800 text-mute-300'">
                  <UiIcon :name="active === i ? 'minus' : 'plus'" :size="16" :stroke="2" />
                </span>
              </button>
              <div
                :id="`svc-panel-${c.slug}`"
                class="grid transition-[grid-template-rows] duration-700 ease-(--ease-out-expo)"
                :class="active === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
              >
                <div class="overflow-hidden">
                  <div class="pb-8 pl-13">
                    <p class="max-w-[56ch] text-mute-300">{{ c.short }}</p>
                    <ul class="mt-5 flex flex-wrap gap-2">
                      <li v-for="s in servicesIn(c.slug)" :key="s.slug">
                        <NuxtLink :to="servicePath(s)" class="inline-flex rounded-full border border-ink-700 px-3.5 py-1.5 text-sm text-mute-300 transition-colors hover:border-signal-400 hover:text-paper-100">
                          {{ s.navLabel || s.title }}
                        </NuxtLink>
                      </li>
                    </ul>
                    <NuxtLink :to="categoryPath(c.slug)" class="mt-6 inline-flex items-center gap-2 font-medium text-signal-400 hover:underline">
                      Explore {{ c.navLabel }} <UiIcon name="arrow-right" :size="16" />
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ol>
        <div class="hidden lg:col-span-5 lg:block">
          <div class="sticky top-28 aspect-[4/3] overflow-hidden rounded-lg border border-ink-700 bg-ink-950">
            <TransitionGroup
              enter-active-class="transition duration-700 ease-(--ease-out-expo)" enter-from-class="opacity-0 scale-[1.04]"
              leave-active-class="transition duration-300 absolute inset-0" leave-to-class="opacity-0"
            >
              <div v-for="(c, i) in categories.filter((_, k) => k === active)" :key="c.slug" class="absolute inset-0 p-6">
                <BlocksCategoryArt :category="c.slug" />
                <p class="eyebrow absolute bottom-5 left-6 text-mute-400">{{ c.title }}</p>
              </div>
            </TransitionGroup>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
