<script setup lang="ts">
import type { Deployment } from '~/utils/publishStatus'

/**
 * Site publish state from GET /v1/deployments/current (JSON null when there has never been one).
 * Polls every 10 s while a build is queued/running, otherwise every 60 s; skips ticks while the tab is hidden.
 */
const { api } = useApi()
const deployment = ref<Deployment | null>(null)
const loaded = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let stopped = false

const pill = computed(() => publishPill(deployment.value))
const title = computed(() => {
  const d = deployment.value
  if (!d) return 'No publish yet'
  const when = d.finishedAt ?? d.startedAt ?? d.createdAt
  return [d.reason, d.user && `by ${d.user}`, when && new Date(when).toLocaleString(), d.status === 'failed' && d.message]
    .filter(Boolean).join(' · ')
})

async function refresh() {
  clearTimeout(timer)
  try {
    if (typeof document === 'undefined' || document.visibilityState !== 'hidden') {
      deployment.value = await api<Deployment | null>('/v1/deployments/current')
      loaded.value = true
    }
  } catch {
    // keep the last known state; 401/2FA redirects are handled by useApi
  } finally {
    if (!stopped) timer = setTimeout(refresh, publishPollMs(deployment.value))
  }
}

onMounted(refresh)
// Pages that start a publish (form editor) bump this so the pill updates right away.
watch(usePublishNudge(), () => refresh())
onBeforeUnmount(() => {
  stopped = true
  clearTimeout(timer)
})

defineExpose({ refresh })
</script>

<template>
  <NuxtLink
    to="/deployments"
    class="hx-chip hx-dot"
    :class="{
      'text-leaf': pill.tone === 'live',
      'text-amber': pill.tone === 'busy',
      'text-danger': pill.tone === 'failed',
      'opacity-0': !loaded,
    }"
    :title="title"
    aria-live="polite"
  >
    <span class="text-navy">{{ pill.text }}</span>
  </NuxtLink>
</template>
