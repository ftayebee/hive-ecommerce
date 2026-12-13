<script setup lang="ts">
import { cleanQuery } from '~/utils/submission'
import { formatDateTime, relativeTime } from '~/utils/time'

definePageMeta({ adminOnly: true })
useHead({ title: 'Activity · Hive Admin' })
const route = useRoute()
const router = useRouter()
const { api } = useApi()

/** ActivityController row; GET /v1/activity is a plain Laravel paginator (50 per page). */
interface Entry {
  id: number
  action: string
  summary: string
  subjectType: string | null
  subjectId: number | null
  createdAt: string | null
  user: { id: number; name: string } | null
}
interface Page { current_page: number; last_page: number; total: number; data: Entry[] }

/** Every action the backend logs (Activity::log calls), with a readable label. */
const ACTIONS: Record<string, string> = {
  'published': 'Published',
  'draft_saved': 'Draft saved',
  'draft_discarded': 'Draft discarded',
  'revision_restored': 'Revision restored',
  'form_created': 'Form created',
  'form_deleted': 'Form deleted',
  'submission.status': 'Submission status changed',
  'submission.deleted': 'Submission deleted',
  'site_rebuild_requested': 'Site rebuild requested',
  'notification_channel_created': 'Channel created',
  'notification_channel_updated': 'Channel updated',
  'notification_channel_deleted': 'Channel deleted',
  'notification_failed': 'Notification failed',
  'user.invited': 'User invited',
  'user.updated': 'User updated',
  'user.deactivated': 'User deactivated',
  'user.password_changed': 'Password changed',
  'session.revoked': 'Session revoked',
}
const actionLabel = (a: string) => ACTIONS[a] ?? a

const str = (v: unknown) => (typeof v === 'string' ? v : '')
const filters = computed(() => ({ user: str(route.query.user), action: str(route.query.action) }))
const page = computed(() => Math.max(1, Number.parseInt(str(route.query.page), 10) || 1))
function setFilter(k: 'user' | 'action', v: string) {
  router.replace({ query: cleanQuery({ ...route.query, [k]: v, page: '' }) })
}
function goPage(n: number) {
  router.replace({ query: cleanQuery({ ...route.query, page: n > 1 ? String(n) : '' }) })
}

const users = ref<{ id: number; name: string }[]>([])
const result = ref<Page | null>(null)
const loading = ref(false)
const error = ref('')
const now = ref(Date.now())
let seq = 0

async function load() {
  const mine = ++seq
  loading.value = true
  error.value = ''
  try {
    const res = await api<Page>('/v1/activity', { query: cleanQuery({ ...filters.value, page: page.value > 1 ? String(page.value) : '' }) })
    if (mine !== seq) return
    result.value = res
    now.value = Date.now()
  } catch (err) {
    if (mine === seq) error.value = apiErrorMessage(err)
  } finally {
    if (mine === seq) loading.value = false
  }
}
watch(() => route.query, load, { immediate: true })
onMounted(async () => {
  try { users.value = await api<{ id: number; name: string }[]>('/v1/users') } catch { /* the filter just lists none */ }
})

const rows = computed(() => result.value?.data ?? [])
const columns = [
  { key: 'createdAt', label: 'When', class: 'whitespace-nowrap' },
  { key: 'user', label: 'Who' },
  { key: 'action', label: 'Action', class: 'whitespace-nowrap' },
  { key: 'summary', label: 'Details' },
]
</script>

<template>
  <div>
    <div>
      <p class="hx-eyebrow">Settings</p>
      <h1 class="hx-h1 mt-2">Activity</h1>
      <p class="text-slate mt-1 text-sm">Who changed what in the admin, newest first.</p>
    </div>

    <form class="hx-card mt-6 grid gap-3 p-4 sm:grid-cols-2" role="search" @submit.prevent>
      <div>
        <label for="a-user" class="hx-label">User</label>
        <select id="a-user" class="hx-input" :value="filters.user" @change="setFilter('user', ($event.target as HTMLSelectElement).value)">
          <option value="">Everyone</option>
          <option v-for="u in users" :key="u.id" :value="String(u.id)">{{ u.name }}</option>
          <option v-if="filters.user && !users.some((u) => String(u.id) === filters.user)" :value="filters.user">User #{{ filters.user }}</option>
        </select>
      </div>
      <div>
        <label for="a-action" class="hx-label">Action</label>
        <select id="a-action" class="hx-input" :value="filters.action" @change="setFilter('action', ($event.target as HTMLSelectElement).value)">
          <option value="">All actions</option>
          <option v-for="(label, a) in ACTIONS" :key="a" :value="a">{{ label }}</option>
          <option v-if="filters.action && !(filters.action in ACTIONS)" :value="filters.action">{{ filters.action }}</option>
        </select>
      </div>
    </form>

    <p v-if="error" role="alert" class="hx-alert mt-4">{{ error }}</p>

    <DataTable class="mt-4" :columns="columns" :rows="rows" :loading="loading" caption="Activity" empty="No activity matches these filters.">
      <template #cell-createdAt="{ row }">
        <time v-if="row.createdAt" class="text-slate" :datetime="row.createdAt" :title="formatDateTime(row.createdAt)">{{ relativeTime(row.createdAt, now) }}</time>
      </template>
      <template #cell-user="{ row }">
        <span :class="row.user ? 'text-navy' : 'text-slate'">{{ row.user?.name ?? 'System' }}</span>
      </template>
      <template #cell-action="{ row }"><span class="hx-chip !py-0.5 !text-xs">{{ actionLabel(row.action) }}</span></template>
      <template #cell-summary="{ row }"><span class="block max-w-xl break-words">{{ row.summary }}</span></template>
    </DataTable>

    <nav v-if="result && result.last_page > 1" class="mt-4 flex items-center justify-end gap-2 text-sm" aria-label="Pagination">
      <button type="button" class="hx-btn-ghost" :disabled="page <= 1 || loading" @click="goPage(page - 1)">Previous</button>
      <span class="text-slate">Page {{ result.current_page }} of {{ result.last_page }}</span>
      <button type="button" class="hx-btn-ghost" :disabled="page >= result.last_page || loading" @click="goPage(page + 1)">Next</button>
    </nav>
  </div>
</template>
