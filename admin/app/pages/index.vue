<script setup lang="ts">
import type { PendingDraft } from '~/types/forms'
import type { Submission } from '~/types/submissions'
import type { Deployment } from '~/utils/publishStatus'
import { leadEmail, leadName } from '~/utils/submission'
import { formatDateTime, percentChange, relativeTime } from '~/utils/time'

useHead({ title: 'Dashboard · Hive Admin' })
const auth = useAuth()
const { api } = useApi()

interface Dashboard {
  leads: { thisWeek: number; lastWeek: number; daily: { date: string; count: number }[] }
  latestSubmissions: Submission[]
  pendingDrafts: number
  lastDeployment: Deployment | null
}

const data = ref<Dashboard | null>(null)
const drafts = ref<PendingDraft[]>([])
const error = ref('')

onMounted(async () => {
  const [dash, pending] = await Promise.allSettled([api<Dashboard>('/v1/dashboard'), api<PendingDraft[]>('/v1/drafts')])
  if (dash.status === 'fulfilled') data.value = dash.value
  else error.value = apiErrorMessage(dash.reason)
  if (pending.status === 'fulfilled') drafts.value = pending.value
})

const change = computed(() => (data.value ? percentChange(data.value.leads.thisWeek, data.value.leads.lastWeek) : null))
const changeText = computed(() => {
  const c = change.value
  if (c === null) return data.value?.leads.thisWeek ? 'new this week' : 'no leads last week'
  return `${c > 0 ? '+' : ''}${c}% vs last week`
})
const deployTone = (s?: string) => (s === 'success' ? 'text-leaf' : s === 'failed' ? 'text-danger' : 'text-amber')
const deployLabel: Record<string, string> = { queued: 'Queued', running: 'Publishing', success: 'Live', failed: 'Failed' }
const editorLink = (d: PendingDraft) => (d.type === 'form' ? `/forms/${d.key}` : '/')
</script>

<template>
  <div>
    <section class="dark hx-panel relative -mx-4 -mt-8 mb-8 h-40 overflow-hidden sm:-mx-6" aria-label="Welcome">
      <HiveBackdrop />
      <div class="relative z-10 flex h-full flex-col justify-end bg-linear-to-t from-panel/80 to-transparent px-4 pb-5 sm:px-6">
        <p class="hx-eyebrow !text-mist">Dashboard</p>
        <h1 class="hx-h1 mt-1 !text-[#F4F7F2]">
          Welcome back<span v-if="auth.user.value">, <span class="hx-accent">{{ auth.user.value.name.split(' ')[0] }}</span></span>
        </h1>
      </div>
    </section>

    <p v-if="error" role="alert" class="hx-alert">{{ error }}</p>

    <div class="grid gap-4 md:grid-cols-3">
      <div class="hx-card p-5" data-testid="kpi-leads">
        <p class="text-slate text-sm font-medium">Leads this week</p>
        <p class="text-navy mt-1 text-3xl font-semibold tracking-tight">{{ data?.leads.thisWeek ?? '–' }}</p>
        <p v-if="data" class="mt-1 text-sm" :class="change === null ? 'text-slate' : change >= 0 ? 'text-leaf' : 'text-danger'">
          {{ changeText }} <span class="text-slate">({{ data.leads.lastWeek }} last week)</span>
        </p>
      </div>
      <NuxtLink to="/forms" class="hx-card block p-5 transition-shadow hover:shadow-[0_0_0_2px_var(--color-leaf)]">
        <p class="text-slate text-sm font-medium">Pending drafts</p>
        <p class="text-navy mt-1 text-3xl font-semibold tracking-tight">{{ data?.pendingDrafts ?? '–' }}</p>
        <p class="text-slate mt-1 text-sm">Saved but not published</p>
      </NuxtLink>
      <NuxtLink to="/deployments" class="hx-card block p-5 transition-shadow hover:shadow-[0_0_0_2px_var(--color-leaf)]" data-testid="last-deployment">
        <p class="text-slate text-sm font-medium">Last site publish</p>
        <template v-if="data?.lastDeployment">
          <p class="hx-dot mt-2 flex items-center gap-2 font-semibold" :class="deployTone(data.lastDeployment.status)">
            <span class="text-navy">{{ deployLabel[data.lastDeployment.status] ?? data.lastDeployment.status }}</span>
          </p>
          <p class="text-slate mt-1 truncate text-sm">
            {{ data.lastDeployment.reason }}<template v-if="data.lastDeployment.user"> · {{ data.lastDeployment.user }}</template>
          </p>
          <p class="text-slate text-xs">{{ relativeTime(data.lastDeployment.finishedAt ?? data.lastDeployment.createdAt) }}</p>
        </template>
        <p v-else class="text-slate mt-2 text-sm">{{ data ? 'No publish yet.' : '–' }}</p>
      </NuxtLink>
    </div>

    <section class="hx-card mt-6 p-5" aria-labelledby="chart-h">
      <h2 id="chart-h" class="hx-h2">Leads, last 30 days</h2>
      <!-- Lazy: keeps ECharts out of the shell preload; it loads with the dashboard only. -->
      <LazyLeadsChart v-if="data" class="mt-3" :daily="data.leads.daily" />
      <div v-else class="mt-3 h-56" />
    </section>

    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      <section class="hx-card p-5" aria-labelledby="latest-h">
        <div class="flex items-center justify-between">
          <h2 id="latest-h" class="hx-h2">Latest submissions</h2>
          <NuxtLink to="/submissions" class="text-slate text-sm hover:text-navy">All →</NuxtLink>
        </div>
        <ul class="mt-3 divide-y divide-[var(--color-line)]">
          <li v-if="data && !data.latestSubmissions.length" class="text-slate py-3 text-sm">No submissions yet.</li>
          <li v-for="s in data?.latestSubmissions ?? []" :key="s.id">
            <NuxtLink :to="`/submissions/${s.id}`" class="flex items-center justify-between gap-3 py-3 hover:bg-cream/60">
              <span class="min-w-0">
                <span class="text-navy block truncate font-medium">{{ leadName(s) || leadEmail(s) || `#${s.id}` }}</span>
                <span class="text-slate block truncate text-xs">{{ leadEmail(s) }} · {{ s.form }} · {{ formatDateTime(s.createdAt) }}</span>
              </span>
              <StatusPill :status="s.status" />
            </NuxtLink>
          </li>
        </ul>
      </section>

      <section class="hx-card p-5" aria-labelledby="drafts-h">
        <h2 id="drafts-h" class="hx-h2">Pending drafts</h2>
        <ul class="mt-3 divide-y divide-[var(--color-line)]">
          <li v-if="!drafts.length" class="text-slate py-3 text-sm">Nothing waiting to be published.</li>
          <li v-for="d in drafts" :key="`${d.type}:${d.key}`">
            <NuxtLink :to="editorLink(d)" class="block py-3 hover:bg-cream/60">
              <span class="text-navy block font-medium">{{ d.title }}</span>
              <span class="text-slate block text-xs">{{ d.draftUpdatedBy ?? 'Someone' }} · {{ relativeTime(d.draftUpdatedAt) }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
