<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error?.statusCode === 404)
useHead({ title: is404.value ? 'Page not found | Hive Ecommerce' : 'Something went wrong | Hive Ecommerce', meta: [{ name: 'robots', content: 'noindex' }] })
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section class="on-dark relative flex min-h-[100svh] items-center overflow-hidden bg-ink-900 pt-(--header-h) text-paper-100">
      <div aria-hidden="true" class="hex-texture absolute inset-0 opacity-80" />
      <div class="container-x relative py-24">
        <p class="eyebrow text-signal-400">Error {{ error?.statusCode || 500 }}</p>
        <h1 class="mt-6 text-display-xl">{{ is404 ? 'Lost in the' : 'Something' }} <span class="serif-accent text-signal-400">{{ is404 ? 'hive.' : 'broke.' }}</span></h1>
        <p class="mt-6 max-w-[48ch] text-lead text-mute-300">{{ is404 ? 'The page you’re looking for has moved or never existed. Try one of these instead.' : 'An unexpected error occurred. Please try again in a moment.' }}</p>
        <div class="mt-10 flex flex-wrap gap-3">
          <UiButton variant="signal" @click="home">Back to home</UiButton>
          <UiButton to="/services/" variant="outline-dark" :icon="false">Explore services</UiButton>
          <UiButton to="/contact/" variant="outline-dark" :icon="false">Contact us</UiButton>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
