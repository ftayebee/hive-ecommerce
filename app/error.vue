<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error?.statusCode === 404)
useHead({ title: is404.value ? 'Page not found | Hive Ecommerce' : 'Something went wrong | Hive Ecommerce', meta: [{ name: 'robots', content: 'noindex' }] })
useStageContext({ form: 'organism' })
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout>
    <section data-hero data-stage="cta" data-index="Lost" class="chapter-ink relative flex min-h-[100svh] flex-col justify-center wrap">
      <p class="kicker mb-8 text-chloro">Error {{ error?.statusCode || 500 }}</p>
      <h1 class="d-xl relative z-10">{{ is404 ? 'This cell' : 'Something' }}<br><span class="serif text-chloro">{{ is404 ? 'is empty.' : 'went wrong.' }}</span></h1>
      <p class="lede mt-8 max-w-[44ch] text-mute-d">{{ is404 ? 'The page you’re looking for has moved or never existed.' : 'An unexpected error occurred. Please try again in a moment.' }}</p>
      <div class="mt-10 flex flex-wrap gap-3">
        <UiBtn variant="chloro" @click="home">Back to home</UiBtn>
        <UiBtn to="/services/" variant="line-light" :arrow="false">Services</UiBtn>
        <UiBtn to="/contact/" variant="line-light" :arrow="false">Contact</UiBtn>
      </div>
    </section>
  </NuxtLayout>
</template>
