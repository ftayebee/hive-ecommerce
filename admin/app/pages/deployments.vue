<script setup lang="ts">
import { deploymentDuration, hasActiveDeployment, type Deployment } from '~/utils/publishStatus'
import { safeHttpUrl } from '~/utils/submission'
import { formatDateTime, relativeTime } from '~/utils/time'

useHead({ title: 'Deployments · Hive Admin' })
const { api } = useApi()
const nudge = usePublishNudge()

/** GET /v1/deployments: the newest 20. Polls every 10 s while one is queued or running. */
const deployments = ref<Deployment[]>([])
const loading = ref(true)
const error = ref('')
const now = ref(Date.now())
let timer: ReturnType<typeof setTimeout> | undefined
let stopped = false

const active = computed(() => hasActiveDeployment(deployments.value))

async function load() {
  clearTimeout(timer)
  const wasActive = active.value
  try {
    if (document.visibilityState !== 'hidden' || !deployments.value.length) {
      deployments.value = await api<Deployment[]>('/v1/deployments')
      now.value = Date.now()
      error.value = ''
      // A build just finished: let the header pill catch up now rather than on its slow poll.
      if (wasActive && !active.value) nudge.value++
    }
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    loading.value = false
    if (!stopped && active.value) timer = setTimeout(load, 10_000)
  }
}

onMounted(load)
// "Rebuild site" (header) and form publishes bump the nudge: show the new deployment at once.
watch(nudge, () => { if (!active.value) load() })
onBeforeUnmount(() => {
  stopped = true
  clearTimeout(timer)
})

const columns = [
  { key: 'status', label: 'Status' },
  { key: 'reason', label: 'Reason' },
  { key: 'user', label: 'By' },
  { key: 'started', label: 'Started', class: 'whitespace-nowrap' },
  { key: 'duration', label: 'Duration', class: 'whitespace-nowrap' },
  { key: 'run', label: 'Run' },
]
const tone = (s: Deployment['status']) => (s === 'success' ? 'text-leaf' : s === 'failed' ? 'text-danger' : 'text-amber')
const startedAt = (d: Deployment) => d.startedAt ?? d.dispatchedAt ?? d.createdAt
</script>

<template>
  <div>
    <div>
      <p class="hx-eyebrow">Site</p>
      <h1 class="hx-h1 mt-2">Deployments</h1>
      <p class="text-slate mt-1 text-sm">
        The last 20 site builds. A build takes a few minutes; this page refreshes while one is running.
      </p>
    </div>

    <p v-if="error" role="alert" class="hx-alert mt-6">{{ error }}</p>

    <DataTable class="mt-6" :columns="columns" :rows="deployments" :loading="loading" caption="Deployments" empty="No deployments yet.">
      <template #cell-status="{ row }">
        <span class="hx-chip hx-dot !py-0.5 !text-xs" :class="tone(row.status)"><span class="text-navy">{{ row.status }}</span></span>
      </template>
      <template #cell-reason="{ row }">
        <span class="text-navy">{{ row.reason || 'Rebuild' }}</span>
        <span v-if="row.status === 'failed' && row.message" class="text-danger mt-0.5 block max-w-md text-xs break-words">{{ row.message }}</span>
      </template>
      <template #cell-user="{ row }"><span class="text-slate">{{ row.user ?? 'System' }}</span></template>
      <template #cell-started="{ row }">
        <span v-if="startedAt(row)" :title="formatDateTime(startedAt(row))">{{ relativeTime(startedAt(row), now) }}</span>
      </template>
      <template #cell-duration="{ row }"><span class="text-slate tabular-nums">{{ deploymentDuration(row, now) || '—' }}</span></template>
      <template #cell-run="{ row }">
        <a
          v-if="safeHttpUrl(row.runUrl)" :href="safeHttpUrl(row.runUrl)!" target="_blank" rel="noopener noreferrer"
          class="text-navy font-medium underline-offset-2 hover:underline"
        >GitHub run</a>
        <span v-else class="text-slate">—</span>
      </template>
    </DataTable>
  </div>
</template>
